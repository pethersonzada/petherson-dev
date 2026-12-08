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
 await expect(page.locator(".rota-study.identity-devproof .case-diagram")).toBeVisible();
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

for(const [width,height] of [[1366,768],[390,844]])test("The van remains visible and moves smoothly through the entire page "+width,async({page})=>{
 await page.setViewportSize({width,height});
 await page.emulateMedia({reducedMotion:"no-preference"});
 await page.goto("/");await page.evaluate(()=>document.fonts.ready);
 const van=page.locator(".route-van");await expect(van).toHaveCount(1);
 if(width<760){await expect(van).toBeHidden();await expect(page.locator(".route-channel")).toBeHidden();await expect(page.locator(".road-landscape")).toBeVisible();await page.evaluate(()=>scrollTo(0,document.documentElement.scrollHeight));await expect(page.locator("footer")).toBeInViewport();expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);return;}
 await expect(page.locator(".route-progress")).toHaveAttribute("data-ready","true");
 const positions=[];
 for(const fraction of [0,.1,.2,.3,.4,.5,.6,.7,.8,.9,1,.8,.6,.4,.2,0]){
  await page.evaluate(f=>scrollTo(0,(document.documentElement.scrollHeight-innerHeight)*f),fraction);
  // Wait for the animation to process the actual scroll, not a stale settled flag.
  await expect.poll(()=>van.evaluate(el=>Math.abs(Number(el.dataset.scroll)-scrollY)<1&&el.dataset.settled==="true")).toBe(true);
  const result=await van.evaluate(el=>{
   const track=document.querySelector("[data-road-track]");
   const distance=Number(el.dataset.distance);
   const point=track.getPointAtLength(distance);
   const r=el.getBoundingClientRect();
   return {distance,scroll:scrollY,top:r.top,bottom:r.bottom,y:r.top+r.height/2,
    error:Math.hypot(point.x-parseFloat(getComputedStyle(el).left),point.y-parseFloat(getComputedStyle(el).top))};
  });
  expect(result.error).toBeLessThan(1);
  expect(result.y).toBeGreaterThanOrEqual(0);
  expect(result.y).toBeLessThanOrEqual(height);
  expect(result.bottom).toBeGreaterThan(0);
  expect(result.top).toBeLessThan(height);
  positions.push(result);
 }
 for(let i=1;i<=10;i++)expect(positions[i].distance).toBeGreaterThanOrEqual(positions[i-1].distance-1);
 for(let i=11;i<positions.length;i++)expect(positions[i].distance).toBeLessThanOrEqual(positions[i-1].distance+1);
 // On the vertical road, equal scroll increments must yield a uniform pace.
 const speeds=positions.slice(5,10).map((p,i)=> (p.distance-positions[i+4].distance)/(p.scroll-positions[i+4].scroll));
 expect(Math.max(...speeds)-Math.min(...speeds)).toBeLessThan(.08);
 await expect(van).toHaveAttribute("data-position","hero");
});

// Cada combinação tem um contexto novo e seu próprio orçamento de tempo.
for(const width of [360,390,430,1366])for(const lang of ["/","/en"])for(const colorScheme of ["light","dark"])test("Featured heading never overlaps BeVans at "+width+" "+lang+" "+colorScheme,async({page})=>{
 await page.setViewportSize({width,height:width<760?844:768});
 await page.emulateMedia({colorScheme,reducedMotion:"reduce"});
 await page.goto(lang,{waitUntil:"domcontentloaded"});
 await expect(page.locator("html")).toHaveAttribute("data-theme",colorScheme);
 await expect(page.locator(".route-index")).toBeVisible();
 await expect(page.locator("#bevans")).toBeVisible();
 await page.evaluate(()=>document.fonts.ready);
 const head=await page.locator(".route-index").boundingBox(),card=await page.locator("#bevans").boundingBox();
 expect(card.y-head.y-head.height).toBeGreaterThanOrEqual(width<760?16:24);
 await expect(page.locator(".route-index a")).toHaveCount(0);
 await expect(page.locator(".route-catalog-end a")).toHaveCount(1);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
});

for(const [width,height] of [[1366,768],[390,844],[360,800]])test("The route continues after Marketplace through contact to the footer "+width,async({page})=>{
 await page.setViewportSize({width,height});
 await page.emulateMedia({reducedMotion:"no-preference"});
 await page.goto("/");await page.evaluate(()=>document.fonts.ready);
 const van=page.locator(".route-van");await expect(van).toHaveCount(1);
 if(width<760){await expect(van).toBeHidden();await expect(page.locator(".route-channel")).toBeHidden();await expect(page.locator(".road-landscape")).toBeVisible();await page.evaluate(()=>scrollTo(0,document.documentElement.scrollHeight));await expect(page.locator("footer")).toBeInViewport();expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);return;}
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

// The road is measured against the actual footer. No deferred section may substitute an estimated height.
test("Home sections retain their full layout before scrolling",async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto("/",{waitUntil:"domcontentloaded"});
 await expect(page.locator(".route-progress")).toBeHidden();
 await page.evaluate(()=>document.fonts.ready);
 const sections=await page.locator(".hero.rota-home~section").evaluateAll(nodes=>nodes.map(node=>({id:node.id,visibility:getComputedStyle(node).contentVisibility||"visible"})));
 expect(sections.some(section=>section.id==="contato")).toBe(true);
 expect(sections.every(section=>section.visibility==="visible")).toBe(true);
});
