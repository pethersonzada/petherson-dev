import {chromium} from "playwright";
import {mkdir,writeFile} from "node:fs/promises";
import {setTimeout as delay} from "node:timers/promises";
import assert from "node:assert/strict";
const base="http://127.0.0.1:3192",out="cordel-hero-preview";
for(let i=0;;i++){try{if((await fetch(base)).ok)break;}catch{}if(i===60)throw Error("Server not ready");await delay(1000);}
await mkdir(out,{recursive:true});
const browser=await chromium.launch(),metrics=[];
const clsInit=()=>{window.__cls=0;new PerformanceObserver(list=>{for(const e of list.getEntries())if(!e.hadRecentInput)window.__cls+=e.value;}).observe({type:"layout-shift",buffered:true});};
const measure=()=>{const box=s=>document.querySelector(s).getBoundingClientRect();const a=box(".road-landscape"),h=box("h1"),p=box(".career-hero .lead"),buttons=[...document.querySelectorAll(".career-hero .actions a")].map(n=>n.getBoundingClientRect().bottom);return {width:innerWidth,height:innerHeight,artWidth:a.width,artHeight:a.height,artLeft:a.left,artRight:a.right,artBottom:a.bottom,nameTop:h.top,leadBottom:p.bottom,actionsBottom:Math.max(...buttons),overflow:document.documentElement.scrollWidth>innerWidth,cls:window.__cls??null,layers:[...document.querySelectorAll("[data-engraving-layer]")].map(n=>n.dataset.engravingLayer),road:!!document.querySelector("[data-landscape-road]"),externalRoad:!!document.querySelector(".route-progress,.route-channel")};};
try{
 for(const [width,height] of [[393,700],[1440,900]])for(const lang of ["pt","en"])for(const theme of ["light","dark"]){
  const context=await browser.newContext({viewport:{width,height},colorScheme:theme,reducedMotion:"reduce",deviceScaleFactor:1});
  try{
   await context.addInitScript(clsInit);
   const page=await context.newPage();
   await page.goto(base+(lang==="en"?"/en":"/"),{waitUntil:"load"});await page.evaluate(()=>document.fonts.ready);
   await page.locator('html[data-theme="'+theme+'"]').waitFor({state:"attached"});
   await delay(250);
   const m=await page.evaluate(measure);metrics.push({lang,theme,...m});
   await page.screenshot({path:out+"/"+lang+"-"+width+"-"+theme+".png",animations:"disabled"});
   assert.equal(m.overflow,false);assert.equal(m.externalRoad,false);assert.equal(m.road,true);
   assert.equal(new Set(m.layers).size,6);assert.equal(m.cls,0);
   if(width===393){assert.ok(m.artHeight/height>=.38&&m.artHeight/height<=.45,JSON.stringify(m));assert.ok(Math.abs(m.artLeft)<=1&&Math.abs(m.artRight-width)<=1,JSON.stringify(m));assert.ok(m.nameTop>=m.artBottom&&m.actionsBottom<=height,JSON.stringify(m));}
   else{assert.ok(m.artWidth>=width*.45,JSON.stringify(m));assert.ok(m.actionsBottom<=height);}
  }finally{await context.close();}
 }
 const staticContext=await browser.newContext({viewport:{width:393,height:700},javaScriptEnabled:false,reducedMotion:"reduce"});
 try{const page=await staticContext.newPage();await page.goto(base);const m=await page.evaluate(measure);metrics.push({noJavaScript:true,...m});assert.ok(m.road&&m.actionsBottom<=700&&!m.overflow);assert.equal(await page.locator(".career-hero .actions a").count(),2);}finally{await staticContext.close();}
 const context=await browser.newContext({viewport:{width:393,height:700},colorScheme:"light",reducedMotion:"no-preference",recordVideo:{dir:"/tmp/cordel-video",size:{width:393,height:700}}});
 let video;
 try{
  await context.addInitScript(clsInit);const page=await context.newPage();video=page.video();await page.goto(base,{waitUntil:"domcontentloaded"});await page.evaluate(()=>document.fonts.ready);await delay(1800);
  const before=await page.locator(".engraving-sky").evaluate(n=>getComputedStyle(n).transform);
  await page.evaluate(async()=>{const start=performance.now();await new Promise(resolve=>{function tick(t){const p=Math.min(1,(t-start)/2600);scrollTo(0,360*p);if(p<1)requestAnimationFrame(tick);else resolve();}requestAnimationFrame(tick);});});
  await delay(600);
  const after=await page.locator(".engraving-sky").evaluate(n=>getComputedStyle(n).transform);
  const motionCLS=await page.evaluate(()=>window.__cls);metrics.push({motion:true,before,after,cls:motionCLS});assert.notEqual(before,after);assert.equal(motionCLS,0);
  await page.evaluate(async()=>{const start=performance.now();await new Promise(resolve=>{function tick(t){const p=Math.min(1,(t-start)/1600);scrollTo(0,360*(1-p));if(p<1)requestAnimationFrame(tick);else resolve();}requestAnimationFrame(tick);});});await delay(400);
 }finally{await context.close();if(video)await video.saveAs(out+"/rolagem-mobile.webm");}
}finally{await browser.close();await writeFile(out+"/metrics.json",JSON.stringify(metrics,null,2));console.log("HERO_METRICS "+JSON.stringify(metrics));}
