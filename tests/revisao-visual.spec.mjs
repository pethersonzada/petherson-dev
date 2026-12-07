import {test,expect} from "@playwright/test";
for(const en of [false,true])for(const [width,height] of [[1366,768],[1577,917],[390,844],[360,800],[430,932]]){
 test("Recruiter review "+(en?"EN":"PT")+" "+width+"x"+height,async({page,browserName},testInfo)=>{
  await page.setViewportSize({width,height});
  await page.emulateMedia({colorScheme:"light",reducedMotion:"reduce"});
  const prefix=en?"/en":"";
  await page.goto(prefix||"/");
  await expect(page.locator("h1")).toHaveText("Miguel Petherson");
  await expect(page.locator("#projetos .project h3")).toHaveText(["DevProof",en?"Service Marketplace":"Marketplace de Serviços"]);
  await expect(page.locator(".career-hero .actions a")).toHaveCount(2);
  await expect(page.locator(".road-landscape")).toBeVisible();
  await expect(page.locator(".road-engraving figcaption")).toHaveCount(0);
  await expect(page.locator(".route-van")).toHaveCount(1);
  await expect(page.locator(".route-stamp")).toHaveCount(0);
  await expect(page.locator(".route-van")).toHaveCSS("background-color","rgba(0, 0, 0, 0)");
  if(width>=1000){const title=await page.locator("h1").evaluate(n=>({height:n.getBoundingClientRect().height,line:parseFloat(getComputedStyle(n).lineHeight)}));expect(Math.abs(title.height-title.line)).toBeLessThan(2);}
  await expect(page.locator(".career-hero .lead")).toHaveText(en?"I build web, mobile, and API applications with Java, Spring Boot, and TypeScript focused on real business rules and automated testing.":"Construo aplicações web, mobile e APIs em Java, Spring Boot e TypeScript com foco em regras de negócio reais e testes automatizados.");
  const name=await page.locator(".hero-eyebrow").boundingBox(),title=await page.locator("h1").boundingBox();expect(name.y+name.height).toBeLessThanOrEqual(title.y+1);
  await expect(page.locator(".hero-location")).toHaveCSS("background-color","rgba(0, 0, 0, 0)");
  await expect(page.getByRole("heading",{name:en?"Featured projects":"Projetos em destaque",exact:true})).toBeVisible();
  await page.evaluate(()=>document.fonts.ready);
  const checkGap=async()=>{const index=await page.locator(".route-index").boundingBox(),card=await page.locator("#bevans").boundingBox();expect(card.y-index.y-index.height).toBeGreaterThanOrEqual(width<=760?20:32);if(width<=760){const title=await page.locator(".route-index h2").boundingBox(),link=await page.locator(".route-index a").boundingBox();expect(link.y).toBeGreaterThanOrEqual(title.y+title.height);await expect(page.locator(".route-index a")).toHaveCSS("white-space","nowrap");}};
  await checkGap();
  const checkMobileHero=async()=>{
   if(width>760)return;
   const title=page.locator(".rota-home h1");
   await expect(title).toHaveCSS("text-align","center");
   for(const selector of [".route-hero-copy",".rota-home h1",".rota-home .actions"]){
    const box=await page.locator(selector).boundingBox();
    expect(Math.abs(box.x+box.width/2-width/2)).toBeLessThanOrEqual(2);
   }
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  };
  await checkMobileHero();
  await expect(page.getByRole("link",{name:en?/Browse all six cases/:/Ver os 6 estudos de caso/})).toBeVisible();
  await expect(page.locator("[data-route-stop]")).toHaveCount(3);
  await expect(page.locator(".route-progress")).toHaveAttribute("data-ready","true");
  await expect(page.locator(".route-progress")).toHaveAttribute("data-mobile",String(width<=760));
  await expect(page.locator(".route-continuation [data-road-fill]")).toHaveAttribute("d",/^M /);
  const artwork=await page.locator(".road-landscape").boundingBox(),copy=await page.locator(".route-hero-copy").boundingBox();
  if(width>=1000)expect(artwork.x).toBeGreaterThanOrEqual(copy.x+copy.width-1);else expect(artwork.y).toBeGreaterThanOrEqual(copy.y+copy.height-1);
  const inkRight=await page.locator(".road-landscape").evaluate(svg=>new DOMPoint(540,150).matrixTransform(svg.getScreenCTM()).x);expect(Math.abs(inkRight-width)).toBeLessThanOrEqual(2);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  await page.evaluate(()=>document.fonts.ready);
  await page.screenshot({path:testInfo.outputPath("home.png"),animations:"disabled"});
  if(browserName==="chromium"&&!en){await page.screenshot({path:testInfo.outputPath("home-full.png"),fullPage:true,animations:"disabled"});await page.locator(".route-index").scrollIntoViewIfNeeded();await page.screenshot({path:testInfo.outputPath("home-feature.png"),animations:"disabled"});await page.evaluate(()=>scrollTo(0,0));}
  await page.emulateMedia({colorScheme:"dark"});
  await expect(page.locator("html")).toHaveAttribute("data-theme","dark");
  await checkGap();
  await checkMobileHero();
  await page.screenshot({path:testInfo.outputPath("home-dark.png"),animations:"disabled"});
  if(browserName==="chromium"&&!en){await page.screenshot({path:testInfo.outputPath("home-full-dark.png"),fullPage:true,animations:"disabled"});await page.locator(".route-index").scrollIntoViewIfNeeded();await page.screenshot({path:testInfo.outputPath("home-feature-dark.png"),animations:"disabled"});}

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
