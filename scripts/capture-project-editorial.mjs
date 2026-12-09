import {chromium} from "playwright";
import {mkdir,writeFile,readFile} from "node:fs/promises";
import {setTimeout as delay} from "node:timers/promises";
import assert from "node:assert/strict";
const mode=process.argv[2],baseline=mode==="baseline",homeOnly=process.argv.includes("--home-only"),base="http://127.0.0.1:"+(baseline?3192:3193),out="project-editorial-preview";
const cases=["bevans","devproof","rm-control","marketplace-de-servicos","helpdesk-ti","face-recognition"];
const routes=["catalog",...cases],metrics=[],differences=[];
for(let i=0;;i++){try{if((await fetch(base)).ok)break;}catch{}if(i===90)throw Error("Server not ready");await delay(1000);}
await mkdir(out+"/"+mode,{recursive:true});
const browser=await chromium.launch();
async function open(page,path,theme){
 await page.goto(base+path,{waitUntil:"load"});
 await page.locator('html[data-theme="'+theme+'"]').waitFor({state:"attached"});
 await page.evaluate(()=>document.fonts.ready);
 await page.evaluate(async()=>{const images=[...document.images].filter(i=>i.getBoundingClientRect().width>0);for(const i of images)i.loading="eager";await Promise.all(images.map(i=>i.decode().catch(()=>{})));});
 await delay(180);
}
async function shot(page,path){
 const style=await page.addStyleTag({content:"html[data-defer-paint] .project-editorial-case :is(#telas,.casebody){content-visibility:visible!important;contain-intrinsic-size:none!important}"});
 try{
  await page.evaluate(async()=>{for(const i of document.images){if(i.getBoundingClientRect().width>0)i.loading="eager";}await Promise.all([...document.images].filter(i=>i.getBoundingClientRect().width>0).map(i=>i.decode().catch(()=>{})));});
  await page.evaluate(()=>scrollTo(0,0));await delay(100);await page.screenshot({path,fullPage:true,animations:"disabled"});
 }finally{await style.evaluate(n=>n.remove());}
}
async function homeShot(page,path){
 // The approved fonts use display:optional. Cold-load timing can select a
 // fallback for one render even after fonts.ready. Warm both builds equally
 // and reload before measuring, without changing any page stylesheet.
 await page.evaluate(async()=>{await Promise.all([...document.fonts].map(f=>f.load().catch(()=>{})));});
 await page.reload({waitUntil:"load"});await page.evaluate(()=>document.fonts.ready);
 await page.evaluate(async()=>{for(const i of document.images)i.loading="eager";await Promise.all([...document.images].map(i=>i.decode().catch(()=>{})));});
 await page.locator("footer").scrollIntoViewIfNeeded();await delay(100);await page.evaluate(()=>scrollTo({top:0,behavior:"instant"}));await delay(120);
 const {width,height,total}=await page.evaluate(()=>({width:innerWidth,height:innerHeight,total:document.documentElement.scrollHeight}));
 const frames=[];
 for(let y=0;y<total;y+=height){
  await page.evaluate(y=>scrollTo({top:y,behavior:"instant"}),y);await delay(90);
  const top=await page.evaluate(()=>scrollY),buffer=await page.screenshot({animations:"disabled"});
  frames.push({y,top,data:buffer.toString("base64")});
 }
 const result=await page.evaluate(async({width,height,total,frames})=>{
  const canvas=document.createElement("canvas");canvas.width=width;canvas.height=total;const ctx=canvas.getContext("2d");
  for(const f of frames){const img=new Image();img.src="data:image/png;base64,"+f.data;await img.decode();const offset=f.y-f.top,count=Math.min(height-offset,total-f.y);ctx.drawImage(img,0,offset,width,count,0,f.y,width,count);}
  return canvas.toDataURL("image/png").split(",")[1];
 },{width,height,total,frames});
 await writeFile(path,Buffer.from(result,"base64"));await page.evaluate(()=>scrollTo({top:0,behavior:"instant"}));
}
async function compare(page,a,b){
 const [before,after]=await Promise.all([readFile(a),readFile(b)]);
 if(before.equals(after))return {pixels:0,ratio:0};
 return page.evaluate(async([a,b])=>{const load=async s=>{const i=new Image();i.src="data:image/png;base64,"+s;await i.decode();return i;};const [x,y]=await Promise.all([load(a),load(b)]);if(x.width!==y.width||x.height!==y.height)return {pixels:-1,ratio:1,before:[x.width,x.height],after:[y.width,y.height]};const canvas=document.createElement("canvas");canvas.width=x.width;canvas.height=x.height;const ctx=canvas.getContext("2d");ctx.drawImage(x,0,0);const aa=ctx.getImageData(0,0,x.width,x.height).data;ctx.clearRect(0,0,x.width,x.height);ctx.drawImage(y,0,0);const bb=ctx.getImageData(0,0,x.width,x.height).data;let count=0;for(let i=0;i<aa.length;i+=4)if(aa[i]!==bb[i]||aa[i+1]!==bb[i+1]||aa[i+2]!==bb[i+2]||aa[i+3]!==bb[i+3])count++;return {pixels:count,ratio:count/(x.width*x.height),width:x.width,height:x.height};},[before.toString("base64"),after.toString("base64")]);
}
async function record(name,width,height,theme,task){
 const context=await browser.newContext({viewport:{width,height},colorScheme:theme,reducedMotion:"no-preference",hasTouch:width<760,recordVideo:{dir:"/tmp/project-editorial-video",size:{width,height}}});
 const page=await context.newPage(),video=page.video();
 try{await task(page);await delay(500);}finally{await context.close();await video.saveAs(out+"/candidate/"+name+".webm");}
}
async function scrollTo(page,selector){await page.locator(selector).evaluate(n=>n.scrollIntoView({block:"start",behavior:"smooth"}));await delay(650);}
try{
 for(const [width,height] of [[393,700],[1440,900]])for(const lang of ["pt","en"])for(const theme of ["light","dark"]){
  const context=await browser.newContext({viewport:{width,height},colorScheme:theme,reducedMotion:"reduce",deviceScaleFactor:1});
  try{
   await context.addInitScript(()=>{window.__cls=0;new PerformanceObserver(list=>{for(const e of list.getEntries())if(!e.hadRecentInput)window.__cls+=e.value;}).observe({type:"layout-shift",buffered:true});});
   const page=await context.newPage(),prefix=lang==="en"?"/en":"",name=lang+"-"+width+"-"+theme;
   await open(page,prefix||"/",theme);await homeShot(page,out+"/"+mode+"/home-"+name+".png");
   const home=await page.evaluate(()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,height:document.documentElement.scrollHeight,cls:window.__cls}));
   metrics.push({mode,route:"home",lang,theme,...home});
   if(baseline)continue;
   differences.push({name,...await compare(page,out+"/baseline/home-"+name+".png",out+"/candidate/home-"+name+".png")});
   if(homeOnly)continue;
   for(const route of routes){
    await open(page,prefix+"/projetos"+(route==="catalog"?"":"/"+route),theme);
    const m=await page.evaluate(()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,height:document.documentElement.scrollHeight,cls:window.__cls,title:document.querySelector("h1")?.textContent,images:[...document.images].filter(n=>n.getBoundingClientRect().width>0).map(n=>({ok:n.complete&&n.naturalWidth>0,src:n.getAttribute("src")}))}));
    metrics.push({mode,route,lang,theme,...m});
    await shot(page,out+"/candidate/"+route+"-"+name+".png");
    if(m.scrollWidth>width||m.images.some(i=>!i.ok))console.error("VISUAL_CHECK",JSON.stringify({route,lang,theme,...m}));
   }
  }finally{await context.close();}
 }
 if(!baseline&&!homeOnly){
  await record("catalog-mobile",393,700,"light",async page=>{
   await open(page,"/projetos","light");await delay(600);
   const select=page.locator(".case-filter select");await select.selectOption("Spring Boot");await delay(650);await page.locator(".case-filter button").click();await delay(500);
   await scrollTo(page,".editorial-catalog-grid .project:nth-child(3)");await scrollTo(page,".secondary-projects");await page.locator(".secondary-projects summary").click();await delay(600);await scrollTo(page,".catalog-browser");
  });
  await record("catalog-desktop",1440,900,"dark",async page=>{
   await open(page,"/projetos","dark");await delay(600);await scrollTo(page,".editorial-catalog-grid");await page.locator(".editorial-catalog-card").first().hover();await delay(700);
   await page.locator(".case-filter input").fill("DevProof");await delay(500);await page.locator(".case-filter button").click();await scrollTo(page,".editorial-catalog-grid .project:nth-child(3)");await scrollTo(page,".secondary-projects");
  });
  await record("bevans-mobile",393,700,"dark",async page=>{
   await open(page,"/projetos/bevans","dark");await delay(500);await scrollTo(page,".case-product-preview");await page.locator(".case-preview-toolbar button").last().click();await delay(600);
   await scrollTo(page,"#evidencias");await scrollTo(page,"#telas");await page.locator("#telas .gallery-trigger").first().click();await page.locator(".gallery-dialog").waitFor();await delay(500);await page.keyboard.press("ArrowRight");await delay(500);await page.keyboard.press("Escape");
   await scrollTo(page,"#detalhes");await page.locator("#detalhes summary").first().click();await page.locator(".architecture-controls button").last().waitFor();await scrollTo(page,"#arquitetura");await page.locator(".architecture-controls button").last().click();await delay(650);
  });
  await record("face-recognition-desktop",1440,900,"light",async page=>{
   await open(page,"/projetos/face-recognition","light");await delay(500);await scrollTo(page,".case-product-preview");await page.locator(".case-preview-devices button").last().click();await delay(650);
   await scrollTo(page,"#telas");await page.locator("#telas .gallery-trigger").first().click();await page.locator(".gallery-dialog").waitFor();await delay(500);await page.keyboard.press("ArrowRight");await delay(500);await page.keyboard.press("Escape");
   await scrollTo(page,"#detalhes");await page.locator("#detalhes summary").first().click();await page.locator(".architecture-controls button").last().waitFor();await scrollTo(page,"#arquitetura");await page.locator(".architecture-controls button").last().click();await delay(650);await scrollTo(page,".editorial-next-project");
  });
  // Client-side navigation must not leak internal styles onto the home.
  const context=await browser.newContext({viewport:{width:393,height:700},colorScheme:"light",reducedMotion:"reduce"});try{const page=await context.newPage();await open(page,"/projetos","light");await page.locator(".editorial-catalog-card a").first().click();await page.locator(".case-product-preview").waitFor();await page.locator(".case-breadcrumb").click();await page.locator(".editorial-catalog-grid").waitFor();await page.locator(".project-editorial-catalog>a").first().click();await page.locator(".rota-home").waitFor();await page.evaluate(()=>document.fonts.ready);await page.evaluate(async()=>{for(const i of document.images)i.loading="eager";await Promise.all([...document.images].map(i=>i.decode().catch(()=>{})));});await delay(200);await homeShot(page,out+"/candidate/home-return-393-light.png");differences.push({name:"home-return-393-light",...await compare(page,out+"/baseline/home-pt-393-light.png",out+"/candidate/home-return-393-light.png")});}finally{await context.close();}
 }
}finally{await browser.close();await writeFile(out+"/"+mode+"/metrics.json",JSON.stringify(metrics,null,2));if(!baseline){await writeFile(out+"/home-comparison.json",JSON.stringify(differences,null,2));console.log("HOME_COMPARISON "+JSON.stringify(differences));console.log("VISUAL_SUMMARY "+JSON.stringify({pages:metrics.length,overflow:metrics.filter(m=>m.width<m.scrollWidth).map(({route,lang,theme,width})=>({route,lang,theme,width})),missingImages:metrics.flatMap(m=>(m.images??[]).filter(i=>!i.ok).map(i=>({route:m.route,src:i.src}))),cls:metrics.filter(m=>m.cls>0).map(({route,lang,theme,width,cls})=>({route,lang,theme,width,cls}))}));}}
assert.ok(metrics.every(m=>m.scrollWidth<=m.width),"Horizontal overflow");
if(!baseline){assert.ok(metrics.every(m=>(m.images??[]).every(i=>i.ok)),"Missing images");assert.ok(differences.every(d=>d.pixels===0),"Home screenshot differences");}
