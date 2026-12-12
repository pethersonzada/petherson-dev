import {test,expect} from "@playwright/test";
for(const en of [false,true]){
 test("Copy feedback has stable bounds and resets "+(en?"EN":"PT"),async({page})=>{
  await page.setViewportSize({width:375,height:768});
  await page.addInitScript(()=>Object.defineProperty(navigator,"clipboard",{configurable:true,value:{writeText:async v=>{window.copiedEmail=v;}}}));
  await page.goto(en?"/en":"/");
  const button=page.locator("#contato .copy-email-button");
  await expect(button).toBeEnabled();
  const before=await button.boundingBox();
  await button.click();
  await expect(button.locator("span").last()).toHaveText(en?"Copied":"Copiado");
  await expect(button).toHaveAttribute("data-copied","true");
  await expect(button.locator("svg path")).toHaveAttribute("d","m5 12 4 4L19 6");
  expect(await page.evaluate(()=>window.copiedEmail)).toBe("pethersonzada@gmail.com");
  const after=await button.boundingBox();
  expect(Math.abs(after.width-before.width)).toBeLessThan(1);expect(Math.abs(after.height-before.height)).toBeLessThan(1);
  await expect(button).toHaveAttribute("data-copied","false",{timeout:3500});
  await expect(page.locator("header.bar nav")).toBeHidden();
  await page.locator(".mobile-menu-toggle").click();
  for(const selector of ["#header-preferences .language-switch a","#header-preferences .theme-switch",".mobile-menu-toggle","#main-navigation a"]){
   for(const control of await page.locator(selector).all()){const box=await control.boundingBox();expect(box.width).toBeGreaterThanOrEqual(44);expect(box.height).toBeGreaterThanOrEqual(44);}
  }
 });
 test("Case navigation follows sections and returns to catalog "+(en?"EN":"PT"),async({page})=>{
  const base=en?"/en":"";
  await page.setViewportSize({width:1440,height:900});await page.goto(base+"/projetos/bevans");
  const nav=page.locator(".product-jump-nav");await expect(nav.locator("a")).toHaveCount(4);
  await nav.locator('a[href="#contribuicao"]').click();await expect(page).toHaveURL(/#contribuicao$/);await expect(page.locator("#contribuicao")).toBeInViewport();
  await nav.locator('a[href="#telas"]').click();await expect(page).toHaveURL(/#telas$/);await expect(page.locator("#telas")).toBeInViewport();
  await nav.locator('a[href="#detalhes"]').click();await expect(page).toHaveURL(/#detalhes$/);
  await expect(page.locator(".case-breadcrumb")).toHaveAttribute("href",base+"/projetos/");
  await expect(page.locator(".case-return")).toHaveAttribute("href",base+"/projetos");
  await page.locator(".case-return").click();await expect(page).toHaveURL(new RegExp(base+"/projetos/?$"));
 });
}
