import {test,expect} from "@playwright/test";
for(const en of [false,true])for(const [width,height] of [[1366,768],[390,844]]){
 test("Recruiter review "+(en?"EN":"PT")+" "+width+"x"+height,async({page},testInfo)=>{
  await page.setViewportSize({width,height});
  const prefix=en?"/en":"";
  await page.goto(prefix||"/");
  await expect(page.locator("h1")).toHaveText(en?"Junior full-stack dev: from Android app to Java API":"Dev full stack júnior: do app Android à API Java");
  await expect(page.locator("#projetos .project h3")).toHaveText(["DevProof",en?"Service Marketplace":"Marketplace de Serviços"]);
  await expect(page.locator(".career-hero .actions a")).toHaveCount(2);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  await page.screenshot({path:testInfo.outputPath("home.png"),animations:"disabled"});
  await page.goto(prefix+"/projetos/bevans");
  await expect(page.locator(".case-navigation a")).toHaveCount(5);
  await expect(page.locator("#detalhes")).not.toHaveAttribute("open","");
  await expect(page.locator(".case-actions .project-share")).toBeVisible();
  await expect(page.locator(".case-actions .case-print-button")).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  await page.screenshot({path:testInfo.outputPath("case.png"),animations:"disabled"});
 });
}
