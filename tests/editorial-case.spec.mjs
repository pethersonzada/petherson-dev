import {test,expect} from "@playwright/test";
for(const en of [false,true])test("Engineering case layout and content "+(en?"EN":"PT"),async({page})=>{
 for(const slug of ["bevans","devproof","marketplace-de-servicos","rm-control","face-recognition","helpdesk-ti"]){
  await page.goto((en?"/en":"")+"/projetos/"+slug);
  await expect(page.locator(".case-diagram svg")).toBeVisible();
  await expect(page.locator(".case-metadata dt")).toHaveText(en?["Role","Core stack","Architecture","Verification / tests"]:["Papel","Stack principal","Arquitetura","Verificação / testes"]);
  await expect(page.locator(".decision-card")).toHaveCount(2);
  await expect(page.locator(".case-sidebar-stack li").first()).toBeVisible();
  await expect(page.locator("#estado-atual .case-status")).toBeVisible();
  for(const width of [375,768,1440]){
   await page.setViewportSize({width,height:900});
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
   const content=await page.locator(".case-reading-content").boundingBox(),sidebar=await page.locator(".case-sidebar").boundingBox();
   if(width>=1000){expect(sidebar.x-content.x-content.width).toBeGreaterThanOrEqual(24);await expect(page.locator(".case-sidebar")).toHaveCSS("position","sticky");}
   else expect(content.y-sidebar.y-sidebar.height).toBeGreaterThanOrEqual(16);
  }
 }
});
