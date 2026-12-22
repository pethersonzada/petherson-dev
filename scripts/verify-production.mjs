import assert from "node:assert/strict";
import {mkdir,writeFile} from "node:fs/promises";
import {chromium} from "playwright";
const origin="https://petherson.dev",expected=process.env.EXPECTED_COMMIT;
assert.match(expected??"",/^[a-f0-9]{40}$/);
const dir="production-visual";await mkdir(dir,{recursive:true});
const browser=await chromium.launch({headless:true}),results=[];
const slugs=["bevans","devproof","rm-control","marketplace-de-servicos","helpdesk-ti","face-recognition"];
try{
 for(const viewport of [{width:1366,height:768},{width:390,height:844}]){
  const context=await browser.newContext({viewport,colorScheme:"light",reducedMotion:"no-preference",hasTouch:viewport.width===390,isMobile:viewport.width===390});
  try{
   const version=await context.request.get(origin+"/version.json?commit="+expected);assert.equal(version.status(),200);assert.equal((await version.json()).commit,expected);
   for(const [lang,path] of [["pt","/"],["en","/en/"]]){
    const page=await context.newPage(),errors=[];page.on("pageerror",e=>errors.push(e.message));
    assert.equal((await page.goto(origin+path,{waitUntil:"load"})).status(),200);await page.evaluate(()=>document.fonts.ready);
    const hero=page.locator(".studio-opening");await hero.evaluate(async el=>{await Promise.allSettled(el.getAnimations({subtree:true}).map(a=>a.finished));});
    assert.equal(await hero.locator("svg,canvas,img,input,figure").count(),0);
    assert.deepEqual(await page.locator("#projetos .home-project-row").evaluateAll(nodes=>nodes.map(n=>n.dataset.product)),["bevans","foreword","guardsent","mercavilo","rm-control","devproof","face-recognition"]);
    assert.equal(await page.locator("#trajetoria li").count(),4);
    const centers=await hero.evaluate(el=>{const mid=document.documentElement.clientWidth/2;return Object.fromEntries(["h1",".studio-location",".studio-role",".studio-hero-details p"].map(s=>{const range=document.createRange();range.selectNodeContents(el.querySelector(s));const r=range.getBoundingClientRect();return [s,r.left+r.width/2-mid]}));});
    for(const n of Object.values(centers))assert.ok(Math.abs(n)<=2,JSON.stringify(centers));
    await page.screenshot({path:dir+"/"+lang+"-"+viewport.width+"-hero.png"});
    await page.evaluate(()=>{window.__scrollEvidence=[];const start=performance.now();function sample(t){window.__scrollEvidence.push({t:t-start,y:scrollY});if(t-start<1650)requestAnimationFrame(sample);}requestAnimationFrame(sample);});
    await page.locator(".studio-explore").click();await page.waitForFunction(()=>location.hash==="#projetos",null,{timeout:4000});await page.waitForTimeout(350);
    const scroll=await page.evaluate(()=>{const points=window.__scrollEvidence,first=points.findIndex(p=>Math.abs(p.y-points[0].y)>1),last=points.findIndex((p,i)=>i>first&&Math.abs(p.y-scrollY)<=2),target=document.getElementById("projetos"),header=document.querySelector("body>header.bar"),root=document.documentElement,offset=Math.max(header.getBoundingClientRect().height,(parseFloat(getComputedStyle(root).scrollPaddingTop)||0)+(parseFloat(getComputedStyle(target).scrollMarginTop)||0));return {duration:last>=0&&first>=0?points[last].t-points[first].t:null,positions:new Set(points.slice(Math.max(first,0),last+1).map(p=>Math.round(p.y))).size,actual:scrollY,expected:Math.max(0,Math.min(root.scrollHeight-root.clientHeight,scrollY+target.getBoundingClientRect().top-offset))};});
    assert.ok(scroll.positions>=8&&scroll.duration>=740&&scroll.duration<=1250,JSON.stringify(scroll));assert.ok(Math.abs(scroll.actual-scroll.expected)<=3,JSON.stringify(scroll));
    await page.screenshot({path:dir+"/"+lang+"-"+viewport.width+"-projects.png"});
    await page.emulateMedia({reducedMotion:"reduce"});
    await page.goto(origin+path,{waitUntil:"load"});await page.locator(".studio-explore").click();await page.waitForFunction(()=>location.hash==="#projetos",null,{timeout:400});
    const prefix=lang==="en"?"/en":"";
    assert.equal((await page.goto(origin+prefix+"/projetos/",{waitUntil:"load"})).status(),200);assert.deepEqual(await page.locator(".catalog-compact-projects .home-project-row").evaluateAll(nodes=>nodes.map(n=>n.dataset.product)),["bevans","foreword","guardsent","mercavilo","rm-control","devproof","face-recognition"]);
    for(const slug of slugs){const response=await page.goto(origin+prefix+"/projetos/"+slug+"/",{waitUntil:"load"});assert.equal(response.status(),200);assert.equal(await page.locator(".experience-case").getAttribute("data-product"),slug);assert.ok(await page.locator(".product-opening h1").isVisible());assert.ok(await page.locator(".product-actions a[href*='github.com']").isVisible());assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);results.push({lang,viewport,slug,status:response.status()});}
    assert.deepEqual(errors,[]);
    results.push({lang,viewport,centers,scroll,errors});await page.close();
   }
  }finally{await context.close();}
 }
}finally{await writeFile(dir+"/geometry.json",JSON.stringify(results,null,2));await browser.close();}
