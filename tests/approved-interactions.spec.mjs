import {test,expect} from "@playwright/test";
import {heroContract,settled} from "./studio-contract.mjs";
for(const en of [false,true])for(const width of [390,1440])test("Anchor navigation progresses, can be interrupted and respects reduced motion "+(en?"EN":"PT")+" "+width,async({page})=>{
 await page.setViewportSize({width,height:844});await page.emulateMedia({reducedMotion:"no-preference"});
 const route=en?"/en":"/";
 async function ready(){await page.goto(route);await settled(page);await page.waitForFunction(()=>document.querySelector(".studio-opening").style.getPropertyValue("--studio-header-height")!=="");}
 await ready();await heroContract(page);
 await page.evaluate(()=>{window.__samples=[];const start=performance.now();function sample(t){window.__samples.push({t:t-start,y:scrollY});if(t-start<1800)requestAnimationFrame(sample);}requestAnimationFrame(sample);});
 await page.locator(".studio-explore").click();await expect(page).toHaveURL(/#projetos$/);
 const result=await page.evaluate(()=>{const samples=window.__samples,first=samples.findIndex(p=>Math.abs(p.y-samples[0].y)>1),last=samples.findIndex((p,i)=>i>first&&Math.abs(p.y-scrollY)<=2);return {duration:first>=0&&last>=0?samples[last].t-samples[first].t:0,positions:new Set(samples.slice(Math.max(0,first),last+1).map(p=>Math.round(p.y))).size};});
 expect(result.positions).toBeGreaterThanOrEqual(8);expect(result.duration).toBeGreaterThanOrEqual(740);expect(result.duration).toBeLessThanOrEqual(1250);await expect(page.locator("#projects-title")).toBeInViewport();
 await ready();await page.locator(".studio-explore").click();await page.waitForFunction(()=>scrollY>10);await page.evaluate(()=>window.dispatchEvent(new WheelEvent("wheel",{deltaY:-100})));await page.waitForTimeout(1300);expect(new URL(page.url()).hash).toBe("");
 await page.emulateMedia({reducedMotion:"reduce"});await ready();await page.locator(".studio-explore").click();await page.waitForFunction(()=>location.hash==="#projetos",null,{timeout:450});
 for(const id of ["sobre","contato"]){await ready();if(width<900)await page.locator(".mobile-menu-toggle").click();await page.locator('#main-navigation a[href="#'+id+'"]').click();await expect(page).toHaveURL(new RegExp("#"+id+"$"));await expect(page.locator("#"+id+" h2")).toBeInViewport();}
});
for(const en of [false,true])test("Catalog icons reserve space before image loading "+(en?"EN":"PT"),async({page})=>{
 await page.setViewportSize({width:412,height:823});await page.emulateMedia({reducedMotion:"reduce"});
 await page.goto((en?"/en":"")+"/projetos");
 const cards=page.locator(".catalog-compact-projects .home-project-row");await expect(cards).toHaveCount(7);
 for(const card of await cards.all()){
  const thumbnail=card.locator(".home-project-thumbnail");await expect(thumbnail).toBeVisible();
  const box=await thumbnail.boundingBox();expect(box.width).toBeGreaterThan(0);expect(box.height).toBeGreaterThan(0);
  await expect(thumbnail.locator("img")).toHaveCount(2);
 }
});
for(const width of [390,1440])for(const theme of ["light","dark"])test("Approved about and contact proportions "+width+" "+theme,async({page})=>{
 await page.setViewportSize({width,height:844});await page.emulateMedia({colorScheme:theme,reducedMotion:"reduce"});await page.goto("/");
 const metrics=await page.evaluate(()=>{const style=s=>getComputedStyle(document.querySelector(s)),font=s=>parseFloat(style(s).fontSize),p=style(".studio-profile>div>p");return {about:font(".studio-profile h2"),paragraph:font(".studio-profile>div>p"),leading:parseFloat(p.lineHeight)/parseFloat(p.fontSize),columns:style(".studio-profile").gridTemplateColumns.split(" ").length,date:font(".studio-profile .timeline-date"),entry:font(".studio-profile .timeline li"),contact:font(".studio-contact h2"),email:font(".studio-contact .hero-contact>a"),padding:parseFloat(style(".studio-contact").paddingTop)};});
 const mobile=width<760;
 expect(metrics.about).toBeGreaterThanOrEqual(mobile?26:32);expect(metrics.about).toBeLessThanOrEqual(mobile?28:36);
 expect(metrics.paragraph).toBeGreaterThanOrEqual(16);expect(metrics.paragraph).toBeLessThanOrEqual(18);expect(metrics.leading).toBeGreaterThanOrEqual(1.5);expect(metrics.leading).toBeLessThanOrEqual(1.65);expect(metrics.columns).toBe(mobile?1:2);
 for(const v of [metrics.date,metrics.entry]){expect(v).toBeGreaterThanOrEqual(14);expect(v).toBeLessThanOrEqual(16);}
 expect(metrics.contact).toBeGreaterThanOrEqual(32);expect(metrics.contact).toBeLessThanOrEqual(36);expect(metrics.email).toBeGreaterThanOrEqual(mobile?17:22);expect(metrics.email).toBeLessThanOrEqual(mobile?22:26);expect(metrics.padding).toBe(mobile?24:32);
});

for(const en of [false,true])test("Catalog loads visible icons and links to case screenshots "+(en?"EN":"PT"),async({page})=>{
 const prefix=en?"/en":"";await page.setViewportSize({width:390,height:844});
 await page.goto(prefix+"/projetos");
 const cards=page.locator(".catalog-compact-projects .home-project-row");await expect(cards).toHaveCount(7);
 for(const card of await cards.all()){
  const icon=card.locator(".home-project-thumbnail img:visible");await icon.scrollIntoViewIfNeeded();
  await expect.poll(()=>icon.evaluate(n=>n.complete&&n.naturalWidth>0)).toBe(true);
 }
 await page.locator('.catalog-compact-projects .home-project-row[data-product="bevans"] h3 a').click();
 await expect(page).toHaveURL(new RegExp(prefix+"/projetos/bevans/?$"));
 await expect(page.locator("#telas .case-thumb")).toHaveCount(12);
});
