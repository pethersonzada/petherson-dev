import {chromium} from "@playwright/test";
import {spawn} from "node:child_process";
import {mkdir,writeFile} from "node:fs/promises";
import {setTimeout as wait} from "node:timers/promises";
const base="http://127.0.0.1:3192",dir="hero-evidence";
await mkdir(dir,{recursive:true});
const server=spawn("npm",["run","start","--","--hostname","127.0.0.1","--port","3192"],{stdio:"inherit",detached:true});
let browser;const results=[];
try{
 for(let i=0;;i++){try{if((await fetch(base)).ok)break;}catch{}if(i===90)throw Error("server unavailable");await wait(500);}
 browser=await chromium.launch();
 for(const width of [1440,1024,768,390,320])for(const theme of ["light","dark"]){
 const height=width<800?844:900,context=await browser.newContext({viewport:{width,height},colorScheme:theme,reducedMotion:"no-preference"});
 try{const page=await context.newPage(),errors=[];page.on("pageerror",e=>errors.push(e.message));
 for(const lang of ["pt","en"]){await page.goto(base+(lang==="en"?"/en":"/"));await page.evaluate(()=>document.fonts.ready);await wait(1150);
 await page.screenshot({path:dir+"/"+lang+"-"+width+"-"+theme+".png"});
 const metrics=await page.evaluate(()=>{const h=document.querySelector("h1"),r=h.getBoundingClientRect(),css=getComputedStyle(h),hero=document.querySelector(".studio-opening").getBoundingClientRect();return {font:css.fontFamily,weight:css.fontWeight,center:Math.round(r.left+r.width/2-innerWidth/2),heroHeight:hero.height,overflow:document.documentElement.scrollWidth>innerWidth,object:!!document.querySelector(".studio-surface"),projects:document.querySelectorAll(".studio-spread").length};});
 results.push({lang,width,theme,...metrics,errors:[...errors]});
 if(width===390&&lang==="pt"){await page.locator(".mobile-menu-toggle").click();await page.screenshot({path:dir+"/menu-"+theme+".png"});await page.keyboard.press("Escape");}
 if(width===1440&&lang==="pt"){await page.locator(".studio-work-heading").scrollIntoViewIfNeeded();await wait(400);await page.screenshot({path:dir+"/handoff-"+theme+".png"});}
 }
 }finally{await context.close();}
 }
}finally{await writeFile(dir+"/metrics.json",JSON.stringify(results,null,2));await browser?.close();try{process.kill(-server.pid,"SIGTERM")}catch{}}
