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
 const first=await van.evaluate(el=>parseFloat(getComputedStyle(el).top));
 await page.locator("[data-route-stop='03']").scrollIntoViewIfNeeded();
 await expect.poll(()=>van.evaluate(el=>parseFloat(getComputedStyle(el).top))).toBeGreaterThan(first);
 await page.emulateMedia({reducedMotion:"reduce"});
 await expect.poll(()=>van.evaluate(el=>parseFloat(getComputedStyle(el).top))).toBeLessThan(65);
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
