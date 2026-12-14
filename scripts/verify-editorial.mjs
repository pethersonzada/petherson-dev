import assert from "node:assert/strict";
import {chromium} from "@playwright/test";
import {spawn} from "node:child_process";
import {mkdir,writeFile} from "node:fs/promises";
import {setTimeout as wait} from "node:timers/promises";
const base="http://127.0.0.1:3192",dir="editorial-evidence",slugs=["bevans","devproof","rm-control","marketplace-de-servicos","helpdesk-ti","face-recognition"];
await mkdir(dir,{recursive:true});
const server=spawn("npm",["run","start","--","--hostname","127.0.0.1","--port","3192"],{stdio:"inherit",detached:true});
let browser;const results=[];
try{
 for(let i=0;;i++){try{if((await fetch(base)).ok)break;}catch{}if(i===90)throw Error("server unavailable");await wait(500);}
 browser=await chromium.launch();
 for(const width of [1440,390])for(const lang of ["pt","en"]){
 const prefix=lang==="en"?"/en":"",page=await browser.newPage({viewport:{width,height:width===390?844:900},reducedMotion:"reduce"}),errors=[];page.on("pageerror",e=>errors.push(e.message));
 try{
 assert.equal((await page.goto(base+(prefix||"/"))).status(),200);await page.evaluate(()=>document.fonts.ready);
 assert.deepEqual(await page.locator(".studio-spread").evaluateAll(nodes=>nodes.map(n=>n.dataset.product)),slugs.slice(0,3));
 assert.equal(await page.locator(".studio-opening h1").innerText().then(t=>t.replace(/\s+/g," ")).then(t=>t.includes("Miguel")&&t.includes("Petherson")),true);
 assert.equal(await page.locator(".studio-opening svg,.studio-opening canvas,.studio-opening img").count(),0);
 await page.screenshot({path:dir+"/"+lang+"-"+width+".png",fullPage:true});
 await page.locator(".studio-explore").click();await page.waitForFunction(()=>location.hash==="#projetos");
 assert.equal((await page.goto(base+prefix+"/projetos")).status(),200);assert.equal(await page.locator(".studio-spread").count(),6);
 for(const slug of slugs){assert.equal((await page.goto(base+prefix+"/projetos/"+slug)).status(),200);assert.equal(await page.locator(".experience-case").getAttribute("data-product"),slug);assert.ok(await page.locator(".contribution-band").isVisible());assert.equal(await page.locator("#detalhes").count(),1);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);}
 assert.deepEqual(errors,[]);results.push({width,lang,passed:true});
 }finally{await page.close();}
 }
}finally{await writeFile(dir+"/metrics.json",JSON.stringify(results,null,2));await browser?.close();try{process.kill(-server.pid,"SIGTERM")}catch{}}
