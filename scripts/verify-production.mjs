import assert from "node:assert/strict";
import {mkdir,writeFile} from "node:fs/promises";
import {chromium} from "playwright";
const origin="https://petherson.dev",expected=process.env.EXPECTED_COMMIT;
assert.match(expected??"",/^[a-f0-9]{40}$/);
const dir="production-visual";
await mkdir(dir,{recursive:true});
const browser=await chromium.launch({headless:true});
const results=[];
try{
 for(const viewport of [{width:1366,height:768},{width:390,height:844}]){
  const context=await browser.newContext({viewport,colorScheme:"light",reducedMotion:"no-preference"});
  try{
   const version=await context.request.get(origin+"/version.json?commit="+expected);
   assert.equal(version.status(),200);assert.equal((await version.json()).commit,expected);
   for(const [lang,path] of [["pt","/"],["en","/en/"]]){
    const page=await context.newPage(),response=await page.goto(origin+path,{waitUntil:"load"});
    assert.equal(response.status(),200);
    await page.locator(".route-progress[data-ready='true']").waitFor({timeout:30000});
    await page.evaluate(()=>document.fonts.ready);
    const prefix=lang+"-"+viewport.width;
    await page.screenshot({path:dir+"/"+prefix+"-hero.png",animations:"disabled"});
    for(const progress of [0,.1,.25,.5,.75,1,.5,0]){
     await page.evaluate(f=>scrollTo(0,(document.documentElement.scrollHeight-innerHeight)*f),progress);
     await page.waitForFunction(()=>{const n=document.querySelector(".route-van");return n?.dataset.settled==="true"&&Math.abs(Number(n.dataset.scroll)-scrollY)<1});
     const geometry=await page.evaluate(()=>{
      const van=document.querySelector(".route-van"),track=document.querySelector("[data-road-track]"),distance=Number(van.dataset.distance),point=track.getPointAtLength(distance),screen=new DOMPoint(point.x,point.y).matrixTransform(track.getScreenCTM()),box=van.getBoundingClientRect();
      return {distance,length:track.getTotalLength(),error:Math.hypot(screen.x-box.x-box.width/2,screen.y-box.y-box.height/2),top:box.top,bottom:box.bottom,left:box.left,right:box.right,overflow:document.documentElement.scrollWidth>innerWidth};
     });
     results.push({lang,viewport,progress,...geometry});
     assert.ok(geometry.error<=2,JSON.stringify(geometry));assert.ok(geometry.top>=-1&&geometry.bottom<=viewport.height+1,JSON.stringify(geometry));assert.ok(geometry.left>=-1&&geometry.right<=viewport.width+1,JSON.stringify(geometry));assert.equal(geometry.overflow,false);
     if(progress===0)assert.equal(geometry.distance,0);
     if(progress===1)assert.ok(Math.abs(geometry.distance-geometry.length)<=2);
     if(progress===.5||progress===1)await page.screenshot({path:dir+"/"+prefix+"-"+(progress===1?"footer":"midpoint")+".png",animations:"disabled"});
    }
    console.log("HTTP 200, SHA "+expected+", geometria aprovada: "+path+" "+viewport.width+"x"+viewport.height);
    await page.close();
   }
  }finally{await context.close();}
 }
}finally{
 await writeFile(dir+"/geometry.json",JSON.stringify(results,null,2));
 await browser.close();
}
