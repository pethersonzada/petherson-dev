import {chromium} from "playwright";
import {mkdir,writeFile} from "node:fs/promises";
import assert from "node:assert/strict";
const out=".lcp-visual";await mkdir(out,{recursive:true});
const browser=await chromium.launch();const results=[];
try{for(const locale of ["pt","en"])for(const theme of ["light","dark"])for(const width of [393,1440])for(const variant of ["baseline","candidate"]){
 const ctx=await browser.newContext({viewport:{width,height:900},colorScheme:theme,reducedMotion:"reduce",deviceScaleFactor:1});
 try{
  const page=await ctx.newPage(),name=[locale,theme,width,variant].join("-"),port=variant==="baseline"?3192:3193;
  await page.goto("http://127.0.0.1:"+port+(locale==="en"?"/en":"")+"/projetos/bevans");
  await page.evaluate(()=>document.fonts.ready);
  const stage=page.locator(".case-preview-stage");
  await stage.locator("img:visible").evaluateAll(async images=>{for(const image of images)image.loading="eager";await Promise.all(images.map(image=>image.decode()));});
  await page.locator(".case-product-preview").screenshot({path:out+"/"+name+"-preview.png",animations:"disabled"});
  const triggers=page.locator("#telas .gallery-trigger");assert.equal(await triggers.count(),12);
  for(const trigger of await triggers.all()){
   await trigger.scrollIntoViewIfNeeded();
   await trigger.locator("img").first().evaluate(async image=>{image.loading="eager";await image.decode();});
   await page.waitForFunction(el=>{const image=el.querySelector("img");return image?.complete&&image.naturalWidth>0&&!image.currentSrc.startsWith("data:");},await trigger.elementHandle());
  }
  await page.locator("#telas").screenshot({path:out+"/"+name+"-gallery.png",animations:"disabled"});
  const geometry=await stage.boundingBox(),actual=await stage.locator("img").first().boundingBox(),overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
  assert.ok(!overflow);results.push({name,geometry,actual,overflow,images:12});
 }finally{await ctx.close();}
}}finally{await browser.close();await writeFile(out+"/metrics.json",JSON.stringify(results,null,2)+"\n");}
for(const candidate of results.filter(r=>r.name.endsWith("candidate"))){const baseline=results.find(r=>r.name===candidate.name.replace("candidate","baseline"));for(const key of ["width","height"])for(const element of ["geometry","actual"])assert.ok(Math.abs(candidate[element][key]-baseline[element][key])<1,"Geometry changed: "+candidate.name+" "+element+" "+key);}
console.log("VISUAL "+JSON.stringify(results.map(r=>({name:r.name,overflow:r.overflow,images:r.images}))));
