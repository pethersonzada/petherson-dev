import {test,expect} from "@playwright/test";
for(const en of [false,true])for(const [width,height] of [[1366,768],[1577,917],[390,844],[360,800],[430,932]]){
 test("Recruiter review "+(en?"EN":"PT")+" "+width+"x"+height,async({page,browserName},testInfo)=>{
  await page.setViewportSize({width,height});
  await page.emulateMedia({colorScheme:"light",reducedMotion:"reduce"});
  const prefix=en?"/en":"";
  await page.goto(prefix||"/");
  await expect(page.locator("h1")).toHaveText("Miguel Petherson.");
  await expect(page.locator("#projetos .showcase-card h3")).toHaveText(["BeVans","DevProof",en?"Service Marketplace":"Marketplace de Serviços"]);
  await expect(page.locator(".home-intro .actions a")).toHaveCount(2);
  await expect(page.locator(".intro-preview")).toBeVisible();
  await expect(page.locator(".road-engraving figcaption")).toHaveCount(0);
  await expect(page.locator(".route-van,.route-progress,.route-channel")).toHaveCount(0);
  await expect(page.locator(".route-stamp")).toHaveCount(0);
  await expect(page.locator(".intro-preview img")).toHaveCount(2);
  await expect(page.locator(".home-intro .lead,.home-intro .hero-ci-line")).toHaveCount(0);
  const name=await page.locator(".intro-top").boundingBox(),title=await page.locator("h1").boundingBox();expect(name.y+name.height).toBeLessThanOrEqual(title.y+1);
  await expect(page.locator(".intro-top")).toHaveCSS("background-color","rgba(0, 0, 0, 0)");
  await expect(page.getByRole("heading",{name:en?"Selected work":"Projetos selecionados",exact:true})).toBeVisible();
  await page.evaluate(()=>document.fonts.ready);
  const checkGap=async()=>{const index=await page.locator(".showcase-heading").boundingBox(),card=await page.locator('.showcase-card[data-product="bevans"]').boundingBox();const gap=width<=600?24:32;await expect(page.locator(".showcase-heading")).toHaveCSS("margin-bottom",`${gap}px`);expect(card.y-index.y-index.height).toBeGreaterThanOrEqual(gap-0.001);await expect(page.locator(".showcase-heading a")).toHaveCount(1);await expect(page.locator(".showcase-heading > a")).toHaveCount(1);};
  await checkGap();
  const checkMobileHero=async()=>{
   if(width>=760)return;
   const title=page.locator(".home-intro h1");
   await expect(title).toHaveCSS("text-align","left");
   for(const selector of [".intro-contact",".home-intro h1",".home-intro .actions"]){
    const box=await page.locator(selector).boundingBox();
    expect(Math.abs(box.x-16)).toBeLessThanOrEqual(2);
   }
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  };
  await checkMobileHero();
  await expect(page.getByRole("link",{name:en?/All projects/:/Todos os projetos/})).toBeVisible();
  await expect(page.locator(".home-work .showcase-card")).toHaveCount(3);
  const artwork=await page.locator(".intro-preview").boundingBox(),copy=await page.locator(".intro-contact").boundingBox();
  if(width>600)expect(artwork.x).toBeGreaterThanOrEqual(copy.x+copy.width-1);else expect(copy.y+copy.height).toBeLessThanOrEqual(artwork.y+1);
  expect(Math.round(artwork.x+artwork.width)).toBeLessThanOrEqual(width);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  await page.evaluate(()=>document.fonts.ready);
  await page.screenshot({path:testInfo.outputPath("home.png"),animations:"disabled"});
  if(browserName==="chromium"&&!en){await page.screenshot({path:testInfo.outputPath("home-full.png"),fullPage:true,animations:"disabled"});await page.locator(".showcase-heading").scrollIntoViewIfNeeded();await page.screenshot({path:testInfo.outputPath("home-feature.png"),animations:"disabled"});await page.evaluate(()=>scrollTo(0,0));}
  await page.emulateMedia({colorScheme:"dark"});
  await expect(page.locator("html")).toHaveAttribute("data-theme","dark");
  await checkGap();
  await checkMobileHero();
  await page.screenshot({path:testInfo.outputPath("home-dark.png"),animations:"disabled"});
  if(browserName==="chromium"&&!en){await page.screenshot({path:testInfo.outputPath("home-full-dark.png"),fullPage:true,animations:"disabled"});await page.locator(".showcase-heading").scrollIntoViewIfNeeded();await page.screenshot({path:testInfo.outputPath("home-feature-dark.png"),animations:"disabled"});}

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
