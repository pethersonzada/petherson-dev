import {test,expect} from "@playwright/test";
for(const en of [false,true])for(const [width,height] of [[1366,768],[390,844]]){
 test("Recruiter review "+(en?"EN":"PT")+" "+width+"x"+height,async({page,browserName},testInfo)=>{
  await page.setViewportSize({width,height});
  await page.emulateMedia({colorScheme:"light",reducedMotion:"reduce"});
  const prefix=en?"/en":"";
  await page.goto(prefix||"/");
  await expect(page.locator("h1")).toHaveText(en?"Junior full-stack dev: from Android app to Java API":"Dev full stack júnior: do app Android à API Java");
  await expect(page.locator("#projetos .project h3")).toHaveText(["DevProof",en?"Service Marketplace":"Marketplace de Serviços"]);
  await expect(page.locator(".career-hero .actions a")).toHaveCount(2);
  await expect(page.locator(".road-landscape")).toBeVisible();
  await expect(page.getByRole("heading",{name:en?"Featured projects":"Projetos em destaque",exact:true})).toBeVisible();
  await expect(page.getByRole("link",{name:en?/Browse all six cases/:/Ver os 6 estudos de caso/})).toBeVisible();
  await expect(page.locator("[data-route-stop]")).toHaveCount(3);
  await expect.poll(()=>page.locator(".route-progress").evaluate(el=>Math.abs(el.getBoundingClientRect().height-el.firstElementChild.getBoundingClientRect().height))).toBeLessThan(1);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  await page.evaluate(()=>document.fonts.ready);
  await page.screenshot({path:testInfo.outputPath("home.png"),animations:"disabled"});
  if(browserName==="chromium"&&process.env.REVIEW_SCREENSHOTS==="1"&&!en){await logCapture(page,"home-"+width);await page.screenshot({path:testInfo.outputPath("home-full.png"),fullPage:true,animations:"disabled"});}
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
  if(browserName==="chromium"&&process.env.REVIEW_SCREENSHOTS==="1"&&!en)await logCapture(page,"case-"+width);
 });
}

async function logCapture(page,label){
 const data=(await page.screenshot({type:"jpeg",quality:65,animations:"disabled"})).toString("base64");
 for(let i=0;i<data.length;i+=4096)console.log("REVIEW_CAPTURE "+label+" "+data.slice(i,i+4096));
}
