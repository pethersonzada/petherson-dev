import {test,expect} from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
for(const scheme of ["light","dark"])for(const url of ["/","/projetos","/projetos/bevans","/projetos/devproof","/projetos/marketplace-de-servicos","/projetos/rm-control","/projetos/face-recognition","/projetos/helpdesk-ti"]){
 test("A rota has no WCAG AA violations in "+scheme+" "+url,async({page})=>{
  await page.emulateMedia({colorScheme:scheme,reducedMotion:"reduce"});
  await page.goto(url);
   await expect(page.locator("html")).toHaveAttribute("data-theme",scheme);
   await page.evaluate(()=>document.fonts.ready);
   const result=await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa"]).analyze();
   expect(result.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))}))).toEqual([]);
 });
}
test("Route moves on scroll without changing navigation and respects reduced motion",async({page})=>{
 await page.emulateMedia({reducedMotion:"no-preference"});
 await page.goto("/");
 const van=page.locator(".route-van");
 await expect(van).toBeVisible();
 await expect(page.locator(".route-progress")).toHaveAttribute("data-ready","true");
 const first=await van.evaluate(el=>parseFloat(getComputedStyle(el).top));
 await page.locator("[data-route-stop='03']").scrollIntoViewIfNeeded();
 await expect.poll(()=>van.evaluate(el=>parseFloat(getComputedStyle(el).top))).toBeGreaterThan(first);
 await page.emulateMedia({reducedMotion:"reduce"});
 await expect(van).toHaveAttribute("data-position","hero");
 const frozen=await van.evaluate(el=>getComputedStyle(el).top);
 await page.evaluate(()=>scrollTo(0,0));
 await expect.poll(()=>van.evaluate(el=>getComputedStyle(el).top)).toBe(frozen);
 await page.goto("/projetos/devproof");
 await expect(page.locator(".rota-home")).toHaveCount(0);
 await expect(page.locator(".rota-study.identity-devproof .project-motif")).toBeVisible();
});

test("Six cases have distinct visual accents and retain their own screenshots",async({page})=>{
 await page.goto("/projetos");
 const cards=page.locator(".case-filter .project-identity");
 await expect(cards).toHaveCount(6);
 const colors=await cards.evaluateAll(nodes=>nodes.map(n=>getComputedStyle(n).getPropertyValue("--project-accent").trim()));
 expect(new Set(colors).size).toBe(6);
 await page.emulateMedia({colorScheme:"dark"});
 await expect(page.locator("html")).toHaveAttribute("data-theme","dark");
 const dark=await cards.evaluateAll(nodes=>nodes.map(n=>getComputedStyle(n).getPropertyValue("--project-accent").trim()));
 expect(new Set(dark).size).toBe(6);
});

test("The single van travels equal path distances for equal scroll distances",async({page})=>{
 await page.setViewportSize({width:1366,height:768});
 await page.emulateMedia({reducedMotion:"no-preference"});
 await page.goto("/");await page.evaluate(()=>document.fonts.ready);
 const van=page.locator(".route-van");await expect(van).toHaveCount(1);
 await expect(page.locator(".route-progress")).toHaveAttribute("data-ready","true");
 const distances=[];
 for(const fraction of [0,.125,.25,.375,.5,.625,.75,.875,1]){
  await page.evaluate(f=>scrollTo(0,(document.documentElement.scrollHeight-innerHeight)*f),fraction);
  await expect.poll(async()=>van.evaluate((el,f)=>{
   const progress=scrollY/(document.documentElement.scrollHeight-innerHeight);
   return Math.abs(progress-f)<.002&&el.dataset.settled==="true";
  },fraction)).toBe(true);
  const distance=await van.evaluate(el=>Number(el.dataset.distance));
  distances.push(distance);
  const error=await van.evaluate(el=>{
   const track=document.querySelector("[data-road-track]");
   const point=track.getPointAtLength(Number(el.dataset.distance));
   return Math.hypot(point.x-parseFloat(getComputedStyle(el).left),point.y-parseFloat(getComputedStyle(el).top));
  });
  expect(error).toBeLessThan(1);
 }
 const step=(distances.at(-1)-distances[0])/8;
 for(let i=1;i<distances.length;i++)expect(Math.abs(distances[i]-distances[i-1]-step)).toBeLessThan(3);
 await expect(van).toHaveAttribute("data-position","end");
 // Reversing scroll must return along the same path.
 await page.evaluate(()=>scrollTo(0,(document.documentElement.scrollHeight-innerHeight)*.5));
 await expect.poll(async()=>Math.abs(Number(await van.getAttribute("data-distance"))-distances[4])).toBeLessThan(2);
});

for(const width of [360,390,430,1366])test("Featured heading never overlaps BeVans at "+width,async({page})=>{
 await page.setViewportSize({width,height:width<760?844:768});
 for(const lang of ["/","/en"])for(const colorScheme of ["light","dark"]){
  await page.emulateMedia({colorScheme,reducedMotion:"reduce"});await page.goto(lang);await page.evaluate(()=>document.fonts.ready);
  const head=await page.locator(".route-index").boundingBox(),card=await page.locator("#bevans").boundingBox();
  expect(card.y-head.y-head.height).toBeGreaterThanOrEqual(width<760?20:32);
  if(width<760){const title=await page.locator(".route-index h2").boundingBox(),link=await page.locator(".route-index a").boundingBox();expect(link.y-title.y-title.height).toBeGreaterThanOrEqual(0);await expect(page.locator(".route-index a")).toHaveCSS("white-space","nowrap");}
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
 }
});

for(const [width,height] of [[1366,768],[390,844],[360,800]])test("The route continues after Marketplace through contact to the footer "+width,async({page})=>{
 await page.setViewportSize({width,height});
 await page.emulateMedia({reducedMotion:"no-preference"});
 await page.goto("/");await page.evaluate(()=>document.fonts.ready);
 const van=page.locator(".route-van");await expect(van).toHaveCount(1);
 await expect(page.locator(".route-progress")).toHaveAttribute("data-ready","true");
 const coords=()=>van.evaluate(el=>({y:parseFloat(getComputedStyle(el).top),x:parseFloat(getComputedStyle(el).left)}));
 await page.evaluate(()=>{const r=document.querySelector('[data-route-stop="03"]').getBoundingClientRect();scrollTo(0,scrollY+r.top+80-innerHeight*.43);});
 await expect.poll(async()=>(await coords()).y).toBeGreaterThan(100);
 // Wait until the van reaches the vertical position of Marketplace, then
 // check that it continues beyond this position and reaches the footer.
 const marketplace=await page.locator('[data-route-stop="03"]').evaluate(el=>el.getBoundingClientRect().top-document.querySelector(".route-progress").getBoundingClientRect().top);
 await page.evaluate(()=>scrollTo(0,document.documentElement.scrollHeight));
 await expect.poll(async()=>(await coords()).y).toBeGreaterThan(marketplace+66);
 await expect(van).toHaveAttribute("data-position","end");
 const last=await van.boundingBox(),footer=await page.locator("footer").boundingBox();
 expect(last.y+last.height/2).toBeGreaterThanOrEqual(footer.y);
 expect(last.y+last.height/2).toBeLessThanOrEqual(footer.y+footer.height);
 expect(last.x+last.width).toBeLessThanOrEqual(footer.x+2);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
 await page.emulateMedia({reducedMotion:"reduce"});
 await expect(van).toHaveAttribute("data-position","hero");
 const frozen=await coords();
 await page.evaluate(()=>scrollTo(0,0));
 await expect.poll(coords).toEqual(frozen);
});
