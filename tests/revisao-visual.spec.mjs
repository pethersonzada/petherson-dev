import {test,expect} from "@playwright/test";
for(const en of [false,true])for(const [width,height] of [[1366,768],[1577,917],[390,844]]){
 test("Recruiter review "+(en?"EN":"PT")+" "+width+"x"+height,async({page,browserName},testInfo)=>{
  await page.setViewportSize({width,height});
  await page.emulateMedia({colorScheme:"light",reducedMotion:"reduce"});
  const prefix=en?"/en":"";
  await page.goto(prefix||"/");
  await expect(page.locator("h1")).toHaveText(en?"Junior full-stack dev: from Android app to Java API":"Dev full stack júnior: do app Android à API Java");
  await expect(page.locator("#projetos .project h3")).toHaveText(["DevProof",en?"Service Marketplace":"Marketplace de Serviços"]);
  await expect(page.locator(".career-hero .actions a")).toHaveCount(2);
  await expect(page.locator(".road-landscape")).toBeVisible();
  await expect(page.locator(".road-engraving figcaption")).not.toContainText(/Gravura original|Original engraving|Original SVG/);
  await expect(page.locator(".route-van")).toHaveCSS("background-color","rgba(0, 0, 0, 0)");
  if(width>=1000){const lines=await page.locator("h1 > span").evaluateAll(nodes=>nodes.map(n=>({height:n.getBoundingClientRect().height,line:parseFloat(getComputedStyle(n).lineHeight)})));expect(lines.every(v=>Math.abs(v.height-v.line)<2)).toBe(true);}
  await expect(page.locator(".hero-nowrap")).toHaveCSS("white-space","nowrap");
  const name=await page.locator(".hero-eyebrow").boundingBox(),title=await page.locator("h1").boundingBox();expect(name.y+name.height).toBeLessThanOrEqual(title.y+1);
  await expect(page.locator(".hero-location")).toHaveCSS("background-color","rgba(0, 0, 0, 0)");
  await expect(page.getByRole("heading",{name:en?"Featured projects":"Projetos em destaque",exact:true})).toBeVisible();
  await expect(page.getByRole("link",{name:en?/Browse all six cases/:/Ver os 6 estudos de caso/})).toBeVisible();
  await expect(page.locator("[data-route-stop]")).toHaveCount(3);
  await expect.poll(()=>page.locator(".route-progress").evaluate(el=>Math.abs(el.getBoundingClientRect().height-el.firstElementChild.getBoundingClientRect().height))).toBeLessThan(1);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  await page.evaluate(()=>document.fonts.ready);
  await page.screenshot({path:testInfo.outputPath("home.png"),animations:"disabled"});
  if(browserName==="chromium"&&!en)await page.screenshot({path:testInfo.outputPath("home-full.png"),fullPage:true,animations:"disabled"});
  await page.emulateMedia({colorScheme:"dark"});
  await expect(page.locator("html")).toHaveAttribute("data-theme","dark");
  await page.screenshot({path:testInfo.outputPath("home-dark.png"),animations:"disabled"});
  await page.emulateMedia({colorScheme:"light"});
  await page.goto(prefix+"/projetos/bevans");
  await expect(page.locator(".route-ticket")).toBeVisible();
  await expect(page.locator(".case-navigation a")).toHaveCount(5);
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
 await expect(page.locator(slug==="catalogo"?".rota-catalog":".rota-study .project-motif")).toBeVisible();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
 await page.evaluate(()=>document.fonts.ready);
 await page.screenshot({path:testInfo.outputPath("case.png"),animations:"disabled"});
 await page.emulateMedia({colorScheme:"dark"});
 await expect(page.locator("html")).toHaveAttribute("data-theme","dark");
 await page.screenshot({path:testInfo.outputPath("case-dark.png"),animations:"disabled"});
});
