import assert from "node:assert/strict";
import {mkdir,writeFile} from "node:fs/promises";
import {spawn} from "node:child_process";
import {setTimeout as wait} from "node:timers/promises";
import {chromium} from "@playwright/test";
const base="http://127.0.0.1:3192",dir="section-spacing-evidence";
await mkdir(dir,{recursive:true});
const server=spawn("npm",["run","start","--","--hostname","127.0.0.1","--port","3192"],{stdio:"inherit",detached:true});
let browser;const results=[];
try{
 for(let i=0;;i++){try{if((await fetch(base)).ok)break;}catch{}if(i===90)throw Error("server unavailable");await wait(500);}
 browser=await chromium.launch();
 for(const width of [1440,1024,390,320])for(const theme of ["light","dark"])for(const lang of ["pt","en"]){
  const page=await browser.newPage({viewport:{width,height:900},colorScheme:theme,reducedMotion:"reduce"}),errors=[];
  page.on("pageerror",e=>errors.push(e.message));
  try{
   assert.equal((await page.goto(base+(lang==="en"?"/en":"/"))).status(),200);
   await page.evaluate(()=>document.fonts.ready);
   const metrics=await page.evaluate(()=>{
    const style=(s)=>{const el=document.querySelector(s),c=getComputedStyle(el),r=el.getBoundingClientRect();return {font:parseFloat(c.fontSize),leading:parseFloat(c.lineHeight)/parseFloat(c.fontSize),padding:parseFloat(c.paddingTop),marginTop:parseFloat(c.marginTop),maxWidth:c.maxWidth,columns:c.gridTemplateColumns,background:c.backgroundColor,color:c.color,width:r.width,height:r.height}};
    return {theme:document.documentElement.dataset.theme,profile:style(".studio-profile"),title:style(".studio-profile h2"),paragraph:style(".studio-profile>div>p"),second:style(".studio-profile>div>p+p"),trajectory:style(".studio-profile .trajectory"),entry:style(".studio-profile .timeline li"),date:style(".studio-profile .timeline-date"),contact:style(".studio-contact"),contactTitle:style(".studio-contact h2"),email:style(".studio-contact .hero-contact>a"),overflow:document.documentElement.scrollWidth>document.documentElement.clientWidth,entries:document.querySelectorAll(".studio-profile .timeline li").length,projects:document.querySelectorAll(".studio-spread").length};
   });
   const mobile=width<=760,between=(v,min,max)=>v>=min&&v<=max;
   assert.equal(metrics.theme,theme);
   assert.ok(between(metrics.title.font,mobile?26:32,mobile?28:36),JSON.stringify(metrics.title));
   assert.ok(between(metrics.paragraph.font,16,18)&&between(metrics.paragraph.leading,1.5,1.65));
   assert.ok(metrics.paragraph.maxWidth!=="none"&&parseFloat(metrics.paragraph.maxWidth)>0);assert.ok(metrics.second.marginTop>=12);
   assert.equal(metrics.profile.columns.split(" ").length,mobile?1:2);
   assert.ok(between(metrics.entry.font,14,16)&&between(metrics.date.font,14,16));
   assert.ok(metrics.entry.padding<=12&&metrics.trajectory.marginTop<=20);
   assert.ok(between(metrics.contactTitle.font,32,36));
   assert.ok(between(metrics.email.font,mobile?17:22,mobile?22:26));
   assert.equal(metrics.contact.padding,mobile?24:32);
   assert.equal(metrics.overflow,false);assert.equal(metrics.entries,4);assert.equal(metrics.projects,3);
   assert.equal(await page.locator(".studio-contact a[href^='mailto:']").count(),1);
   assert.equal(await page.locator(".studio-contact a[download]").count(),1);
   assert.deepEqual(errors,[]);
   for(const [name,selector] of [["sobre",".studio-profile"],["contato",".studio-contact"]]){
    await page.locator(selector).screenshot({path:dir+"/"+name+"-"+lang+"-"+theme+"-"+width+".png",animations:"disabled"});
   }
   results.push({width,theme,lang,...metrics,passed:true});
  }finally{await page.close();}
 }
}finally{await writeFile(dir+"/metrics.json",JSON.stringify(results,null,2));await browser?.close();try{process.kill(-server.pid,"SIGTERM")}catch{}}
