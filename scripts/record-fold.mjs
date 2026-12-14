import {chromium} from "@playwright/test";
import {mkdir,writeFile} from "node:fs/promises";
import {spawn} from "node:child_process";
import {setTimeout as wait} from "node:timers/promises";
const base="http://127.0.0.1:3192",dir="fold-evidence";
await mkdir(dir+"/videos",{recursive:true});
const server=spawn("npm",["run","start","--","--hostname","127.0.0.1","--port","3192"],{stdio:"inherit",detached:true});
let browser;const results=[];
try{
 for(let i=0;;i++){try{if((await fetch(base)).ok)break;}catch{}if(i===90)throw Error("server unavailable");await wait(500);}
 browser=await chromium.launch();
 for(const width of [1440,390]){
  const height=width===390?844:900,context=await browser.newContext({viewport:{width,height},recordVideo:{dir:dir+"/videos",size:{width,height}},reducedMotion:"no-preference"});
  try{
   const page=await context.newPage();page.setDefaultTimeout(15000);const errors=[];page.on("pageerror",e=>errors.push(e.message));
   await page.goto(base);await page.evaluate(()=>document.fonts.ready);await wait(700);
   await page.screenshot({path:dir+"/home-"+width+".png"});
   const scrollThrough=async()=>{
    const end=await page.evaluate(()=>document.documentElement.scrollHeight-innerHeight);
    for(let y=0;y<end;y+=height*.42){await page.evaluate(y=>scrollTo({top:y,behavior:"smooth"}),y);await wait(420);}
    await page.evaluate(()=>scrollTo({top:document.documentElement.scrollHeight,behavior:"smooth"}));await wait(500);
   };
   await scrollThrough();
   const slugs=["bevans","devproof","rm-control","marketplace-de-servicos","helpdesk-ti","face-recognition"];
   for(const slug of slugs){
    await page.goto(base+"/projetos");const work=page.locator('.fold-work[data-product="'+slug+'"]');await work.scrollIntoViewIfNeeded();await wait(450);
    await work.locator(".fold-work-image").click();await page.waitForURL(u=>u.pathname.replace(/\/$/,"")==="/projetos/"+slug);await wait(800);
    await page.screenshot({path:dir+"/"+slug+"-"+width+".png"});
    await scrollThrough();
    results.push({width,slug,overflow:await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),errors:[...errors]});
   }
  }finally{await context.close();}
 }
}finally{await writeFile(dir+"/metrics.json",JSON.stringify(results,null,2));await browser?.close();try{process.kill(-server.pid,"SIGTERM")}catch{}}
