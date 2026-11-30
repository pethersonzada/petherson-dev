import {test,expect} from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
for(const scheme of ["light","dark"]){
 test("A rota has no WCAG AA violations in "+scheme,async({page})=>{
  await page.emulateMedia({colorScheme:scheme,reducedMotion:"reduce"});
  for(const url of ["/","/projetos/bevans"]){
   await page.goto(url);
   await expect(page.locator("html")).toHaveAttribute("data-theme",scheme);
   await page.evaluate(()=>document.fonts.ready);
   const result=await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa"]).analyze();
   expect(result.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))}))).toEqual([]);
  }
 });
}
test("Route moves on scroll without changing navigation and respects reduced motion",async({page})=>{
 await page.emulateMedia({reducedMotion:"no-preference"});
 await page.goto("/");
 const van=page.locator(".route-van");
 await expect(van).toBeVisible();
 const first=await van.evaluate(el=>parseFloat(getComputedStyle(el).top));
 await page.locator("[data-route-stop='03']").scrollIntoViewIfNeeded();
 await expect.poll(()=>van.evaluate(el=>parseFloat(getComputedStyle(el).top))).toBeGreaterThan(first);
 await page.emulateMedia({reducedMotion:"reduce"});
 await expect.poll(()=>van.evaluate(el=>parseFloat(getComputedStyle(el).top))).toBeLessThan(65);
 await page.goto("/projetos/devproof");
 await expect(page.locator(".rota-case,.rota-home")).toHaveCount(0);
});
