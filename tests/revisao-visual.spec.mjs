import {test,expect} from "@playwright/test";
import {heroContract,projectContract,featuredGap} from "./studio-contract.mjs";
for(const en of [false,true])for(const [width,height] of [[1366,768],[1577,917],[390,844],[360,800],[430,932]]){
 test("Recruiter review "+(en?"EN":"PT")+" "+width+"x"+height,async({page,browserName},testInfo)=>{
  await page.setViewportSize({width,height});
  await page.emulateMedia({colorScheme:"light",reducedMotion:"reduce"});
  const prefix=en?"/en":"";
  await page.goto(prefix||"/");
  await heroContract(page,{fullFold:true});await projectContract(page);await featuredGap(page);
  await expect(page.getByRole("heading",{name:en?"Selected projects":"Projetos em destaque",exact:true})).toBeVisible();
  await expect(page.getByRole("link",{name:en?/All projects/:/Todos os projetos/})).toBeVisible();
  const checkGap=()=>featuredGap(page);
  const checkMobileHero=()=>heroContract(page);
  await page.evaluate(()=>document.fonts.ready);
  await page.screenshot({path:testInfo.outputPath("home.png"),animations:"disabled"});
  if(browserName==="chromium"&&!en){await page.screenshot({path:testInfo.outputPath("home-full.png"),fullPage:true,animations:"disabled"});await page.locator(".studio-work-heading").scrollIntoViewIfNeeded();await page.screenshot({path:testInfo.outputPath("home-feature.png"),animations:"disabled"});await page.evaluate(()=>scrollTo(0,0));}
  await page.emulateMedia({colorScheme:"dark"});
  await expect(page.locator("html")).toHaveAttribute("data-theme","dark");
  await checkGap();
  await checkMobileHero();
  await page.screenshot({path:testInfo.outputPath("home-dark.png"),animations:"disabled"});
  if(browserName==="chromium"&&!en){await page.screenshot({path:testInfo.outputPath("home-full-dark.png"),fullPage:true,animations:"disabled"});await page.locator(".studio-work-heading").scrollIntoViewIfNeeded();await page.screenshot({path:testInfo.outputPath("home-feature-dark.png"),animations:"disabled"});}

  await page.emulateMedia({colorScheme:"light"});
  await page.goto(prefix+"/projetos/bevans");
  await expect(page.locator(".case-product-preview img").first()).toBeVisible();
  await expect(page.locator("#detalhes .case-diagram svg")).toHaveCount(1);
  await expect(page.locator(".case-diagram")).toBeHidden();
  await expect(page.locator(".product-jump-nav a")).toHaveCount(4);
  await expect(page.locator("#detalhes")).not.toHaveAttribute("open","");
  await expect(page.locator(".case-actions .project-share")).toBeVisible();
  await expect(page.locator(".case-actions .case-print-button")).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  await page.evaluate(()=>document.fonts.ready);
  await page.screenshot({path:testInfo.outputPath("case.png"),animations:"disabled"});
  await page.emulateMedia({colorScheme:"dark"});
  await expect(page.locator("html")).toHaveAttribute("data-theme","dark");
  await page.screenshot({path:testInfo.outputPath("case-dark.png"),animations:"disabled"});
  await page.emulateMedia({colorScheme:"light"});
  await expect(page.locator("html")).toHaveAttribute("data-theme","light");
  
 });
}


for(const slug of ["devproof","marketplace-de-servicos","rm-control","face-recognition","helpdesk-ti","catalogo"])for(const [width,height] of [[1366,768],[390,844]])test("Rota final "+slug+" "+width,async({page},testInfo)=>{
 await page.setViewportSize({width,height});
 await page.emulateMedia({colorScheme:"light",reducedMotion:"reduce"});
 await page.goto(slug==="catalogo"?"/projetos":"/projetos/"+slug);
 await expect(page.locator(slug==="catalogo"?".experience-catalog":".experience-case .case-product-preview")).toBeVisible();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
 await page.evaluate(()=>document.fonts.ready);
 await page.screenshot({path:testInfo.outputPath("case.png"),animations:"disabled"});
 await page.emulateMedia({colorScheme:"dark"});
 await expect(page.locator("html")).toHaveAttribute("data-theme","dark");
 await page.screenshot({path:testInfo.outputPath("case-dark.png"),animations:"disabled"});
});
