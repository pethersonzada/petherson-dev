import {test,expect} from "@playwright/test";
import {writeFile} from "node:fs/promises";
import {projectEngravingPath,connectRoad} from "../src/app/data/roadGeometry.mjs";
test("Original cubic geometry survives affine conversion",()=>{
 const art=projectEngravingPath("M468 151.5C420 153 381 170 411 185C471 215 377 249 284 262C184 276 75 280 0 280",{a:.5,b:0,c:0,d:.5,e:500,f:100},{x:100,y:20});
 expect(art.end).toEqual({x:400,y:220});expect(art.path.match(/C/g)).toHaveLength(3);expect(connectRoad(art,30,250,1000,50).endsWith("L 30 1000")).toBe(true);
});
for(const width of [375,768,1366,1440,320,760,761,999,1000])for(const en of [false,true])for(const theme of ["light","dark"])test("Continuous road "+width+" "+(en?"EN":"PT")+" "+theme,async({page},testInfo)=>{
 await page.setViewportSize({width,height:768});await page.emulateMedia({colorScheme:theme,reducedMotion:"no-preference"});await page.goto(en?"/en":"/");
 await page.evaluate(()=>document.fonts.ready);await expect(page.locator(".route-progress")).toHaveAttribute("data-ready","true");
 const result=await page.evaluate(()=>{
  const path=document.querySelector("[data-road-track]"),edge=document.querySelector("[data-road-edge]"),van=document.querySelector(".route-van"),channel=document.querySelector(".route-channel").getBoundingClientRect(),m=path.getScreenCTM(),length=path.getTotalLength(),half=parseFloat(getComputedStyle(edge).strokeWidth)/2;
  const elements=[...document.querySelectorAll("main h1,main h2,main h3,main p,main a,main button,main .project,main #bevans,main img,main .case-status,footer a,footer p,footer span")].filter(n=>!n.closest(".route-progress")&&n.getBoundingClientRect().width>0&&n.getBoundingClientRect().height>0).map(n=>({name:n.tagName+" "+n.textContent.slice(0,60),rect:n.getBoundingClientRect()}));
  const collisions=new Set(),radius=Math.max(half,Math.hypot(van.getBoundingClientRect().width,van.getBoundingClientRect().height)/2);
  for(let d=0;d<=length;d+=2){const p=path.getPointAtLength(d),q=new DOMPoint(p.x,p.y).matrixTransform(m);for(const {name,rect:b} of elements){const dx=Math.max(b.left-q.x,0,q.x-b.right),dy=Math.max(b.top-q.y,0,q.y-b.bottom);if(Math.hypot(dx,dy)<radius)collisions.add(name);}}
  return {length,channel:channel.width,collisions:[...collisions],same:[...document.querySelectorAll("[data-road-edge],[data-road-fill],[data-road-marking]")].every(n=>n.getAttribute("d")===path.getAttribute("d")),title:document.querySelector("#flagship-title").getBoundingClientRect().bottom,overflow:document.documentElement.scrollWidth>innerWidth};
 });
 await testInfo.attach("geometry",{body:JSON.stringify(result,null,2),contentType:"application/json"});await page.screenshot({path:testInfo.outputPath("hero.png")});
 expect.soft(result.same).toBe(true);expect.soft(result.collisions).toEqual([]);if([375,768,1366,1440].includes(width))expect.soft(result.title).toBeLessThanOrEqual(744);expect.soft(result.overflow).toBe(false);
 const van=page.locator(".route-van");
 const measurements=[];
 for(const progress of [0,.1,.25,.5,.75,.9,1,.75,.5,.25,0]){
  await page.evaluate(f=>scrollTo(0,(document.documentElement.scrollHeight-innerHeight)*f),progress);
  await expect.poll(()=>van.evaluate(n=>Math.abs(Number(n.dataset.scroll)-scrollY)<1&&n.dataset.settled==="true")).toBe(true);
  const geometry=await van.evaluate(n=>{const path=document.querySelector("[data-road-track]"),length=path.getTotalLength(),distance=Number(n.dataset.distance),max=Math.max(1,document.documentElement.scrollHeight-innerHeight),expected=scrollY/max*length,p=path.getPointAtLength(expected),q=new DOMPoint(p.x,p.y).matrixTransform(path.getScreenCTM()),b=n.getBoundingClientRect();const before=path.getPointAtLength(Math.max(0,expected-1)),after=path.getPointAtLength(Math.min(length,expected+1)),angle=Math.atan2(after.y-before.y,after.x-before.x)*180/Math.PI,actual=parseFloat(n.style.getPropertyValue("--van-angle"));
  return {progress:scrollY/max,distanceError:Math.abs(distance-expected),positionError:Math.hypot(q.x-b.x-b.width/2,q.y-b.y-b.height/2),angleError:Math.abs(((actual-angle+540)%360)-180),screenCenterY:b.y+b.height/2,viewportHeight:innerHeight};});
  measurements.push(geometry);
  expect.soft(geometry.distanceError).toBeLessThanOrEqual(2);expect.soft(geometry.positionError).toBeLessThanOrEqual(2);
 }
 await writeFile(testInfo.outputPath("geometry.json"),JSON.stringify({width,en,theme,...result,measurements},null,2));
 await page.emulateMedia({reducedMotion:"reduce"});await expect(van).toHaveAttribute("data-position","hero");await page.evaluate(()=>scrollTo(0,document.documentElement.scrollHeight));await expect.poll(()=>van.evaluate(n=>Number(n.dataset.distance))).toBe(0);
});
