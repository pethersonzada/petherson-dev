import assert from "node:assert/strict";
import {mkdir,writeFile} from "node:fs/promises";
import {chromium} from "playwright";
const origin="https://petherson.dev",expected=process.env.EXPECTED_COMMIT;
assert.match(expected??"",/^[a-f0-9]{40}$/);
const dir="production-visual";await mkdir(dir,{recursive:true});
const browser=await chromium.launch({headless:true}),results=[];
try{
 for(const viewport of [{width:1366,height:768},{width:390,height:844}]){
  const context=await browser.newContext({viewport,colorScheme:"light",reducedMotion:"reduce"});
  try{
   const version=await context.request.get(origin+"/version.json?commit="+expected);assert.equal(version.status(),200);assert.equal((await version.json()).commit,expected);
   for(const [lang,path] of [["pt","/"],["en","/en/"]]){
    const page=await context.newPage();assert.equal((await page.goto(origin+path,{waitUntil:"load"})).status(),200);await page.evaluate(()=>document.fonts.ready);
    assert.equal(await page.locator(".route-progress,.route-channel,.route-van").count(),0);assert.equal(await page.locator("[data-landscape-road]").count(),1);
    assert.equal(await page.locator(".route-projects article").count(),3);assert.equal(await page.locator("#trajetoria li").count(),4);
    for(const [progress,name] of [[0,"hero"],[.5,"midpoint"],[1,"footer"]]){
     await page.evaluate(f=>scrollTo(0,(document.documentElement.scrollHeight-innerHeight)*f),progress);
     const geometry=await page.evaluate(()=>({overflow:document.documentElement.scrollWidth>innerWidth,mainWidth:document.querySelector("main").getBoundingClientRect().width,footer:document.querySelector("footer").getBoundingClientRect().toJSON()}));
     assert.equal(geometry.overflow,false);if(progress===1)assert.ok(geometry.footer.bottom<=viewport.height+1&&geometry.footer.top<viewport.height);
     results.push({lang,viewport,progress,...geometry});await page.screenshot({path:dir+"/"+lang+"-"+viewport.width+"-"+name+".png",animations:"disabled"});
    }
    await page.close();
   }
  }finally{await context.close();}
 }
}finally{await writeFile(dir+"/geometry.json",JSON.stringify(results,null,2));await browser.close();}
