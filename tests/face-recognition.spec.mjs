import {test,expect} from "@playwright/test";
for(const en of [false,true]){
 test("Face Recognition bilingual case and engineering details "+(en?"EN":"PT"),async({page,request})=>{
  const prefix=en?"/en":"";
  await page.goto(prefix+"/projetos");
  await expect(page.locator('.catalog-compact-projects .home-project-row[data-product="face-recognition"] h3 a')).toBeVisible();
  await page.goto(en?"/en/projects/face-recognition":"/projetos/face-recognition");
  await expect(page).toHaveURL(new RegExp(prefix+"/projetos/face-recognition$"));
  await expect(page.locator("html")).toHaveAttribute("lang",en?"en":"pt-BR");
  await expect(page.getByRole("heading",{level:1,name:"Face Recognition"})).toBeVisible();
  await expect(page.locator("#contribuicao")).toContainText("SQLite");
  await expect(page.locator("#evidencias")).toContainText(en?"End-to-end integration with fictional data":"A integração ponta a ponta com dados fictícios");
  await expect(page.locator("#codigo a[href$=\"46262116872\"]")).toHaveText(en?/Passing end-to-end integration/:/Integração ponta a ponta aprovada/);
  await expect(page.locator("#evidencias")).not.toContainText(/\b\d{11}\b/);
  await page.locator("#detalhes > summary").click();
  await expect(page.locator("#arquitetura")).toBeVisible();
  await page.locator("#api").getByRole("button",{name:"POST /v1/demo-requests"}).click();
  await expect(page.locator("#api")).toContainText("202 Accepted");
  await expect(page.locator("#adrs details")).toHaveCount(3);
  await expect(page.locator("video")).toHaveCount(0);
  const screenshot=await request.get("/cases/face-recognition-landing.jpg");
  expect(screenshot.status()).toBe(200);
  expect(screenshot.headers()["content-type"]).toContain("image/jpeg");
  expect((await screenshot.body()).length).toBeGreaterThan(12000);
  await expect(page.locator("#telas img").first()).toHaveAttribute("alt",en?/Face Recognition landing page in the visual review/:/landing page do Face Recognition na revisão visual/);
  await expect(page.locator("#telas .case-thumb")).toHaveCount(3);
  for(const file of ["face-recognition-desktop","face-recognition-pessoas"]){const image=await request.get("/cases/"+file+".jpg");expect(image.status()).toBe(200);expect(image.headers()["content-type"]).toContain("image/jpeg");expect((await image.body()).length).toBeGreaterThan(12000);}
  for(const width of [1280,390,360]){
   await page.setViewportSize({width,height:850});
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
   const trigger=page.locator("#telas .gallery-trigger").first();
   await trigger.click();
   const img=page.locator(".gallery-dialog img");
   await expect(img).toBeVisible();
   await expect.poll(()=>img.evaluate(i=>i.complete&&i.naturalWidth>0)).toBe(true);
   await page.keyboard.press("Escape");
   await expect(trigger).toBeFocused();
  }
  await page.goto(prefix+"/curriculo");
  await expect(page.locator(".resume-paper")).toContainText("Face Recognition");
  expect(await(await request.get("/sitemap.xml")).text()).toContain(prefix+"/projetos/face-recognition");
 });
}
