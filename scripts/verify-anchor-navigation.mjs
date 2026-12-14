import {chromium} from "@playwright/test";
import {mkdir,writeFile} from "node:fs/promises";
const base=process.env.PREVIEW_URL;
if(!base)throw Error("PREVIEW_URL required");
const dir="anchor-evidence";
await mkdir(dir,{recursive:true});
const browser=await chromium.launch(),results=[];
const assert=(condition,message)=>{if(!condition)throw Error(message);};
try{
 for(const width of [1440,390])for(const lang of ["pt","en"]){
  const height=width===390?844:900,context=await browser.newContext({viewport:{width,height},hasTouch:width===390,isMobile:width===390,reducedMotion:"no-preference",recordVideo:{dir:dir+"/videos",size:{width,height}}});
  const page=await context.newPage(),errors=[];page.on("pageerror",e=>errors.push(e.message));
  const url=base+(lang==="en"?"/en/":"/");
  async function ready(){
   await page.goto(url,{waitUntil:"domcontentloaded"});await page.evaluate(()=>document.fonts.ready);
   await page.locator(".studio-opening").evaluate(async el=>{await Promise.allSettled(el.getAnimations({subtree:true}).map(a=>a.finished));});
  }
  async function trigger(selector){
   if(selector.startsWith("#main-navigation")&&width===390)await page.locator(".mobile-menu-toggle").click();
   await page.evaluate(()=>{window.__anchorSamples=[];const start=performance.now();function sample(now){window.__anchorSamples.push({t:now-start,y:scrollY});if(now-start<1650)requestAnimationFrame(sample);}requestAnimationFrame(sample);});
   await page.locator(selector).click();
  }
  async function inspect(id,selector){
   await ready();await trigger(selector);await page.waitForFunction(id=>location.hash==="#"+id,id,{timeout:3500});await page.waitForTimeout(500);
   const data=await page.evaluate(id=>{
    const target=document.getElementById(id),root=document.documentElement,header=document.querySelector("body>header.bar"),offset=Math.max(header.getBoundingClientRect().height,(parseFloat(getComputedStyle(root).scrollPaddingTop)||0)+(parseFloat(getComputedStyle(target).scrollMarginTop)||0));
    const expected=Math.max(0,Math.min(root.scrollHeight-root.clientHeight,scrollY+target.getBoundingClientRect().top-offset));
    const points=window.__anchorSamples,first=points.findIndex(p=>Math.abs(p.y-points[0].y)>1),final=points.findIndex((p,i)=>i>first&&Math.abs(p.y-scrollY)<=2);
    const moving=points.slice(Math.max(0,first),final+1),unique=new Set(moving.map(p=>Math.round(p.y))).size;
    return {expected,actual:scrollY,distance:Math.abs(scrollY-points[0].y),duration:final>=0&&first>=0?points[final].t-points[first].t:null,unique,points,focus:document.activeElement===target};
   },id);
   results.push({width,lang,id,selector,...data});
   assert(Math.abs(data.expected-data.actual)<=3,"Incorrect destination: "+JSON.stringify({width,lang,id,...data,points:undefined}));
   assert(data.unique>=8&&data.duration>=550&&data.duration<=1350,"Scroll was not progressive: "+JSON.stringify({width,lang,id,...data,points:undefined}));
   if(selector===".studio-explore")assert(data.duration>=740&&data.duration<=1250,"Hero scroll duration outside tolerance");
   await page.screenshot({path:dir+"/"+lang+"-"+width+"-"+id+"-"+(selector===".studio-explore"?"hero":"nav")+".png"});
  }
  try{
   await inspect("projetos",".studio-explore");
   await inspect("projetos",'#main-navigation a[href="#projetos"]');
   await inspect("sobre",'#main-navigation a[href="#sobre"]');
   await inspect("contato",'#main-navigation a[href="#contato"]');
   await ready();await trigger(".studio-explore");await page.waitForTimeout(220);
   const interruptedAt=await page.evaluate(()=>scrollY);
   if(width===390){await page.touchscreen.tap(10,300);}else{await page.mouse.wheel(0,-80);}
   await page.waitForTimeout(1400);
   const after=await page.evaluate(()=>({y:scrollY,hash:location.hash}));
   results.push({width,lang,interruption:{interruptedAt,after}});
   assert(interruptedAt>0&&after.hash!=="#projetos","Input did not interrupt scrolling");
   assert(!errors.length,"JavaScript errors: "+errors.join("; "));
   await page.emulateMedia({reducedMotion:"reduce"});await ready();
   await page.locator(".studio-explore").click();await page.waitForFunction(()=>location.hash==="#projetos",null,{timeout:400});
   results.push({width,lang,reducedMotion:true,errors});
  }finally{await context.close();}
 }
}finally{await browser.close();await writeFile(dir+"/metrics.json",JSON.stringify(results,null,2));}
