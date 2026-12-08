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
test("Engraving motion respects reduced motion and does not change navigation",async({page})=>{
 await page.setViewportSize({width:393,height:700});await page.emulateMedia({reducedMotion:"no-preference"});await page.goto("/");
 const sky=page.locator(".engraving-sky"),ground=page.locator("[data-engraving-layer=ground]");
 const offset=async n=>n.evaluate(el=>{const t=getComputedStyle(el).transform;return t==="none"?0:new DOMMatrixReadOnly(t).m42*el.ownerSVGElement.getScreenCTM().d;});
 await page.evaluate(()=>scrollTo(0,180));
 await expect.poll(async()=>Math.abs(await offset(sky)-await offset(ground))).toBeGreaterThanOrEqual(16);
 expect(Math.abs(await offset(sky)-await offset(ground))).toBeLessThanOrEqual(24);
 await page.emulateMedia({reducedMotion:"reduce"});
 await expect.poll(()=>offset(sky)).toBe(0);await expect.poll(()=>offset(ground)).toBe(0);
 await page.goto("/projetos/devproof");await expect(page.locator(".rota-home")).toHaveCount(0);
 await expect(page.locator(".rota-study.identity-devproof .case-product-preview")).toBeVisible();
 await page.locator("#detalhes > summary").click();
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

for(const [width,height] of [[1366,768],[390,844]])test("Projects stamp once without hiding content "+width,async({page})=>{
 await page.setViewportSize({width,height});await page.emulateMedia({reducedMotion:"no-preference"});await page.goto("/");
 const cards=page.locator(".route-projects article");await expect(cards).toHaveCount(3);
 for(const card of await cards.all()){await card.scrollIntoViewIfNeeded();await expect(card).toHaveAttribute("data-stamped","true");await expect(card).toHaveCSS("animation-name","cordel-stamp");await expect(card.locator("a")).toBeVisible();}
 await page.evaluate(()=>scrollTo(0,0));for(const card of await cards.all())await expect(card).toHaveAttribute("data-stamped","true");
 await page.emulateMedia({reducedMotion:"reduce"});for(const card of await cards.all())await expect(card).toHaveCSS("animation-name","none");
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

for(const [width,height] of [[1366,768],[390,844],[360,800]])test("Marketplace through contact and footer remain reachable "+width,async({page})=>{
 await page.setViewportSize({width,height});await page.goto("/");
 await expect(page.locator(".route-van,.route-progress,.route-channel")).toHaveCount(0);
 for(const selector of [".route-marketplace-de-servicos a",".route-catalog-end a","#contato a[href^='mailto:']","#contato .copy-email-button","footer a"]){const target=page.locator(selector);await target.scrollIntoViewIfNeeded();await expect(target).toBeInViewport();await expect(target).toBeVisible();}
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
});

// Home layout is complete before scrolling.
test("Home sections retain their full layout before scrolling",async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto("/",{waitUntil:"domcontentloaded"});
 await expect(page.locator(".route-progress,.route-channel,.route-van")).toHaveCount(0);
 await page.evaluate(()=>document.fonts.ready);
 const sections=await page.locator(".hero.rota-home~section").evaluateAll(nodes=>nodes.map(node=>({id:node.id,visibility:getComputedStyle(node).contentVisibility||"visible"})));
 expect(sections.some(section=>section.id==="contato")).toBe(true);
 expect(sections.every(section=>section.visibility==="visible")).toBe(true);
});
