import {test,expect} from "@playwright/test";
const slugs=["bevans","devproof","rm-control","face-recognition"];
for(const en of [false,true])for(const width of [1440,390])test("Product discovery and case narrative "+(en?"EN":"PT")+" "+width,async({page})=>{
 const prefix=en?"/en":"";await page.setViewportSize({width,height:width===390?844:900});await page.emulateMedia({reducedMotion:"reduce"});
 await page.goto(prefix||"/");await expect(page.locator(".studio-opening h1")).toContainText("Miguel");await expect(page.locator(".studio-opening h1")).toContainText("Petherson");
 await page.goto(prefix+"/projetos");await expect(page.locator(".catalog-compact-projects .home-project-row")).toHaveCount(7);
 await expect(page.locator(".catalog-curated-more .catalog-card")).toHaveCount(2);
 for(const slug of slugs){
  const link=page.locator('.catalog-compact-projects .home-project-row[data-product="'+slug+'"] h3 a');
  await link.scrollIntoViewIfNeeded();await link.click();
  await expect(page).toHaveURL(new RegExp(prefix+"/projetos/"+slug+"/?$"));
  await expect(page.locator(".experience-case")).toHaveAttribute("data-product",slug);
  await expect(page.locator(".product-opening h1")).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  await page.locator(".case-breadcrumb").click();
  await expect(page.locator(".catalog-compact-projects .home-project-row")).toHaveCount(7);
 }
});
for(const en of [false,true])for(const scheme of ["light","dark"])for(const width of [1440,390])test("Finishing: typography, palette, disclosure "+(en?"EN":"PT")+" "+scheme+" "+width,async({page})=>{
 await page.setViewportSize({width,height:width===390?844:900});await page.emulateMedia({colorScheme:scheme,reducedMotion:"no-preference"});
 await page.goto(en?"/en":"/");await page.evaluate(()=>document.fonts.ready);
 const heading=page.locator(".studio-opening h1"),name=heading.locator(".studio-name-word > span").first();
 await name.evaluate(async n=>{await Promise.allSettled(n.getAnimations().map(a=>a.finished));});await expect(name).toHaveCSS("transform","matrix(1, 0, 0, 1, 0, 0)");
 const style=await heading.evaluate(n=>({font:getComputedStyle(n).fontFamily,weight:getComputedStyle(n).fontWeight,size:parseFloat(getComputedStyle(n).fontSize),line:parseFloat(getComputedStyle(n).lineHeight),overflow:getComputedStyle(n).overflow}));
 expect(style.font.startsWith("system-ui")).toBe(true);expect(style.weight).toBe("780");expect(style.size).toBeCloseTo(width===390?48.75:120.96,1);expect(style.line/style.size).toBeGreaterThanOrEqual(1.09);expect(style.overflow).toBe("visible");
 await expect(page.locator("body")).toHaveCSS("background-color",scheme==="light"?"rgb(244, 245, 247)":"rgb(20, 20, 25)");
 expect(await page.locator("body").evaluate(n=>getComputedStyle(n).fontFamily)).toMatch(/Geist/i);
 await expect(page.locator("header dialog,header input[type=search],header [aria-keyshortcuts]")).toHaveCount(0);
 const toggle=page.locator(".mobile-menu-toggle"),nav=page.locator("#main-navigation");
 if(width===390){await expect(nav).toBeHidden();await toggle.click();await expect(nav).toBeVisible();await expect(nav.locator("a")).toHaveCount(4);await page.keyboard.press("Escape");await expect(nav).toBeHidden();await expect(toggle).toBeFocused();}
 else{await expect(nav).toBeVisible();await expect(toggle).toBeHidden();}
 await page.goto((en?"/en":"")+"/projetos/bevans");const details=page.locator("#detalhes");await expect(details).toHaveCSS("border-top-width","0px");await expect(details).toHaveCSS("border-left-width","0px");await expect(details).toHaveCSS("border-top-left-radius","0px");
 const title=await page.locator(".product-opening h1").evaluate(n=>parseFloat(getComputedStyle(n).fontSize));expect(title).toBeGreaterThanOrEqual(44);expect(title).toBeLessThanOrEqual(88);
});

for(const en of [false,true])test("Imagens dos projetos usam recursos locais e ícones temáticos "+(en?"EN":"PT"),async({page})=>{
 const prefix=en?"/en":"";await page.setViewportSize({width:390,height:844});
 for(const path of [prefix||"/",prefix+"/projetos"]){
  await page.goto(path);
  const cards=page.locator(path.endsWith("/projetos")?".catalog-compact-projects .home-project-row":".home-project-row");
  await expect(cards).toHaveCount(7);
  for(const card of await cards.all()){
   const icons=card.locator(".home-project-icon img");
   await expect(icons).toHaveCount(2);
   for(const img of await icons.all())await expect(img).toHaveAttribute("src",/\/project-icons\//);
  }
 }
});
for(const en of [false,true])test("Links do catálogo têm nome acessível e navegação por teclado "+(en?"EN":"PT"),async({page})=>{
 const prefix=en?"/en":"";
 for(const path of [prefix||"/",prefix+"/projetos"]){
  await page.goto(path);
  const cards=page.locator(path.endsWith("/projetos")?".catalog-compact-projects .home-project-row":".home-project-row");
  await expect(cards).toHaveCount(7);
  for(const card of await cards.all()){
   const link=card.locator("h3 a");
   const name=(await card.locator("h3").innerText()).replace(/\s*↗\s*$/,"");
   await expect(link).toHaveAccessibleName(new RegExp(name));
   await expect(link).toHaveAttribute("href",/\/projetos\//);
  }
  const first=cards.first().locator("h3 a");
  await first.focus();await expect(first).toBeFocused();await page.keyboard.press("Enter");
  await expect(page).toHaveURL(new RegExp(prefix+"/projetos/bevans/?$"));
  await expect(page.locator("h1")).toHaveText("BeVans");
 }
});
