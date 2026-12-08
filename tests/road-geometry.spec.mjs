import {test,expect} from "@playwright/test";
import {writeFile} from "node:fs/promises";
import {projectEngravingPath,connectRoad,createScrollMapping,distanceAtScroll} from "../src/app/data/roadGeometry.mjs";
test("Original cubic geometry survives affine conversion",()=>{
 const art=projectEngravingPath("M468 151.5C420 153 381 170 411 185C471 215 377 249 284 262C184 276 75 280 0 280",{a:.5,b:0,c:0,d:.5,e:500,f:100},{x:100,y:20});
 expect(art.end).toEqual({x:400,y:220});expect(art.path.match(/C/g)).toHaveLength(3);expect(connectRoad(art,30,250,1000,50).endsWith("L 30 1000")).toBe(true);
});
for(const width of [375,768,1366,1440,320,760,761,999,1000])for(const en of [false,true])for(const theme of ["light","dark"])test("Continuous road "+width+" "+(en?"EN":"PT")+" "+theme,async({page},testInfo)=>{
 await page.setViewportSize({width,height:768});await page.emulateMedia({colorScheme:theme,reducedMotion:"no-preference"});await page.goto(en?"/en":"/");
 await page.evaluate(()=>document.fonts.ready);
 if(width<760){await expect(page.locator(".route-progress")).toBeHidden();await expect(page.locator(".route-channel")).toBeHidden();await expect(page.locator(".road-landscape")).toBeVisible();expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);await page.screenshot({path:testInfo.outputPath("hero.png")});return;}
 await expect(page.locator(".route-progress")).toHaveAttribute("data-ready","true");
 const result=await page.evaluate(()=>{
  const path=document.querySelector("[data-road-track]"),edge=document.querySelector("[data-road-edge]"),van=document.querySelector(".route-van"),channel=document.querySelector(".route-channel").getBoundingClientRect(),m=path.getScreenCTM(),length=path.getTotalLength(),half=Number(edge.dataset.roadWidth)/2;
  const elements=[...document.querySelectorAll("main h1,main h2,main h3,main p,main a,main button,main .project,main #bevans,main img,main .case-status,footer a,footer p,footer span")].filter(n=>!n.closest(".route-progress")&&n.getBoundingClientRect().width>0&&n.getBoundingClientRect().height>0).map(n=>({name:n.tagName+" "+n.textContent.slice(0,60),rect:n.getBoundingClientRect()}));
  const collisions=new Set(),radius=Math.max(half,Math.hypot(van.getBoundingClientRect().width,van.getBoundingClientRect().height)/2);
  for(let d=0;d<=length;d+=2){const p=path.getPointAtLength(d),q=new DOMPoint(p.x,p.y).matrixTransform(m);for(const {name,rect:b} of elements){const dx=Math.max(b.left-q.x,0,q.x-b.right),dy=Math.max(b.top-q.y,0,q.y-b.bottom);if(Math.hypot(dx,dy)<radius)collisions.add(name);}}
  return {length,channel:channel.width,collisions:[...collisions],same:document.querySelector("[data-road-marking]").getAttribute("d")===path.getAttribute("d")&&parseFloat(getComputedStyle(document.querySelector("[data-road-marking]")).strokeDashoffset)===0,seam:(()=>{const art=document.querySelector("[data-landscape-road]"),p=new DOMPoint(0,280).matrixTransform(art.getScreenCTM()).matrixTransform(m.inverse()),scale=Math.hypot(art.getScreenCTM().a,art.getScreenCTM().b);return [[edge,17],[document.querySelector("[data-road-fill]"),12]].every(([r,h])=>[-.25,.25].every(dx=>[-1,1].every(sign=>r.isPointInFill(new DOMPoint(p.x+dx,p.y+sign*h*scale*.85))&&!r.isPointInFill(new DOMPoint(p.x+dx,p.y+sign*(h*scale+.6))))));})(),title:document.querySelector("#flagship-title").getBoundingClientRect().bottom,overflow:document.documentElement.scrollWidth>innerWidth};
 });
 await testInfo.attach("geometry",{body:JSON.stringify(result,null,2),contentType:"application/json"});await page.screenshot({path:testInfo.outputPath("hero.png")});
 expect.soft(result.same).toBe(true);expect.soft(result.seam).toBe(true);expect.soft(result.collisions).toEqual([]);if([375,768,1366,1440].includes(width))expect.soft(result.title).toBeLessThanOrEqual(744);expect.soft(result.overflow).toBe(false);
 const van=page.locator(".route-van");
 const measurements=[];
 const fractions=[0,.025,.05,.075,.1,.15,.2,.25,.3,.4,.5,.6,.7,.75,.8,.9,.95,1];
 for(const progress of [...fractions,...fractions.slice(0,-1).reverse()]){
  await page.evaluate(f=>scrollTo(0,(document.documentElement.scrollHeight-innerHeight)*f),progress);
  await expect.poll(()=>van.evaluate(n=>Math.abs(Number(n.dataset.scroll)-scrollY)<1&&n.dataset.settled==="true")).toBe(true);
  const geometry=await van.evaluate(n=>{const path=document.querySelector("[data-road-track]"),length=path.getTotalLength(),distance=Number(n.dataset.distance),max=Math.max(1,document.documentElement.scrollHeight-innerHeight),p=path.getPointAtLength(distance),q=new DOMPoint(p.x,p.y).matrixTransform(path.getScreenCTM()),b=n.getBoundingClientRect();const before=path.getPointAtLength(Math.max(0,distance-1)),after=path.getPointAtLength(Math.min(length,distance+1)),angle=Math.atan2(after.y-before.y,after.x-before.x)*180/Math.PI,actual=parseFloat(n.style.getPropertyValue("--van-angle"));
  const body=n.querySelector("[data-van-body]").getScreenCTM(),dx=after.x-before.x,dy=after.y-before.y,norm=Math.hypot(dx,dy)||1;
  const forwardDot=(body.a*dx+body.b*dy)/(Math.hypot(body.a,body.b)*norm),wheelsDot=(body.c*dy-body.d*dx)/(Math.hypot(body.c,body.d)*norm);
  return {forwardDot,wheelsDot,progress:scrollY/max,distance,length,positionError:Math.hypot(q.x-b.x-b.width/2,q.y-b.y-b.height/2),angleError:Math.abs(((actual-angle+540)%360)-180),screenCenterY:b.y+b.height/2,viewportHeight:innerHeight,top:b.top,bottom:b.bottom,left:b.left,right:b.right,viewportWidth:innerWidth};});
  measurements.push(geometry);
  expect.soft(geometry.distance).toBeGreaterThanOrEqual(0);expect.soft(geometry.distance).toBeLessThanOrEqual(geometry.length);
  expect.soft(geometry.positionError).toBeLessThanOrEqual(2);expect.soft(geometry.angleError).toBeLessThanOrEqual(1);expect.soft(geometry.forwardDot).toBeGreaterThan(.999);expect.soft(geometry.wheelsDot).toBeGreaterThan(.999);
  expect.soft(geometry.screenCenterY).toBeGreaterThanOrEqual(0);expect.soft(geometry.screenCenterY).toBeLessThanOrEqual(geometry.viewportHeight);
  expect.soft(geometry.top).toBeGreaterThanOrEqual(-1);expect.soft(geometry.bottom).toBeLessThanOrEqual(geometry.viewportHeight+1);
  expect.soft(geometry.left).toBeGreaterThanOrEqual(-1);expect.soft(geometry.right).toBeLessThanOrEqual(geometry.viewportWidth+1);
 }
 const forward=measurements.slice(0,fractions.length),reverse=measurements.slice(fractions.length);
 expect.soft(forward[0].distance).toBe(0);expect.soft(Math.abs(forward.at(-1).distance-forward.at(-1).length)).toBeLessThanOrEqual(2);
 for(let i=1;i<forward.length;i++)expect.soft(forward[i].distance).toBeGreaterThanOrEqual(forward[i-1].distance);
 for(let i=0;i<reverse.length;i++)expect.soft(Math.abs(reverse[i].distance-forward[forward.length-2-i].distance)).toBeLessThanOrEqual(2);
 await writeFile(testInfo.outputPath("geometry.json"),JSON.stringify({width,en,theme,...result,measurements},null,2));
 await page.emulateMedia({reducedMotion:"reduce"});await expect(van).toHaveAttribute("data-position","hero");await page.evaluate(()=>scrollTo(0,document.documentElement.scrollHeight));await expect.poll(()=>van.evaluate(n=>Number(n.dataset.distance))).toBe(0);
});

test("Arc-length mapping is continuous, monotonic and reversible at the turn",()=>{
 // 1200px of horizontal approach, then 3600px of straight vertical road.
 const pointAt=d=>({x:Math.max(0,1200-d),y:400+Math.max(0,d-1200)});
 const map=createScrollMapping({length:4800,verticalLength:3600,maxScroll:3360,viewportHeight:768,originY:0,vehicleRadius:24,pointAt});
 expect(distanceAtScroll(map,0)).toBe(0);expect(distanceAtScroll(map,3360)).toBe(4800);
 let previous=0;
 for(let scroll=0;scroll<=3360;scroll++){
  const d=distanceAtScroll(map,scroll),y=pointAt(d).y-scroll;
  expect(d).toBeGreaterThanOrEqual(previous);expect(y).toBeGreaterThanOrEqual(24);expect(y).toBeLessThanOrEqual(744);
  expect(d-previous).toBeLessThanOrEqual(7);previous=d;
 }
 expect(distanceAtScroll(map,map.turnScroll)).toBeCloseTo(map.turnDistance,8);
 expect(Math.abs(distanceAtScroll(map,map.turnScroll+.001)-distanceAtScroll(map,map.turnScroll-.001))).toBeLessThan(.01);
 const speed=(distanceAtScroll(map,2000)-distanceAtScroll(map,1600))/400;
 expect((distanceAtScroll(map,2800)-distanceAtScroll(map,2400))/400).toBeCloseTo(speed,8);
});
for(const en of [false,true])test("Road recalibrates on portrait and landscape resize "+(en?"EN":"PT"),async({page})=>{
 await page.setViewportSize({width:390,height:844});await page.emulateMedia({reducedMotion:"no-preference"});await page.goto(en?"/en":"/");
 const road=page.locator(".route-progress"),van=page.locator(".route-van");
 await expect(road).toBeHidden();
 for(const [width,height] of [[390,640],[844,600],[768,1024],[1440,900],[390,844]]){
  await page.setViewportSize({width,height});if(width<760){await expect(road).toBeHidden();await expect(page.locator(".route-channel")).toBeHidden();expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);continue;}
  await expect(road).toHaveAttribute("data-ready","true");await expect(road).toHaveAttribute("data-viewport",width+"x"+height);
  for(const fraction of [0,.05,.15,.35,.6,.85,1,.5,0]){
   await page.evaluate(f=>scrollTo(0,(document.documentElement.scrollHeight-innerHeight)*f),fraction);
   await expect.poll(()=>van.evaluate(n=>Math.abs(Number(n.dataset.scroll)-scrollY)<1&&n.dataset.settled==="true")).toBe(true);
   const v=await van.evaluate(n=>{const path=document.querySelector("[data-road-track]"),distance=Number(n.dataset.distance),p=path.getPointAtLength(distance),q=new DOMPoint(p.x,p.y).matrixTransform(path.getScreenCTM()),b=n.getBoundingClientRect();return {error:Math.hypot(q.x-b.x-b.width/2,q.y-b.y-b.height/2),top:b.top,bottom:b.bottom,left:b.left,right:b.right,overflow:document.documentElement.scrollWidth>innerWidth};});
   expect.soft(v.error).toBeLessThanOrEqual(2);expect.soft(v.top).toBeGreaterThanOrEqual(-1);expect.soft(v.bottom).toBeLessThanOrEqual(height+1);expect.soft(v.left).toBeGreaterThanOrEqual(-1);expect.soft(v.right).toBeLessThanOrEqual(width+1);expect.soft(v.overflow).toBe(false);
  }
 }
});
