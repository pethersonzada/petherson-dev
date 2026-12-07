import {test,expect} from "@playwright/test";
for(const en of [false,true])test("Hero contact, proof, portrait and flagship budget "+(en?"EN":"PT"),async({page})=>{
 await page.addInitScript(()=>Object.defineProperty(navigator,"clipboard",{configurable:true,value:{writeText:async v=>{window.heroCopied=v;}}}));
 await page.goto(en?"/en":"/");
 const hero=page.locator(".career-hero"),contact=hero.locator(".hero-contact");
 await expect(hero.locator(".hero-proof-line")).toContainText(en?"3 browsers":"3 navegadores");
 await expect(hero.locator(".route-portrait")).toBeVisible();
 await expect(contact.locator('a[href="mailto:pethersonzada@gmail.com"]')).toBeVisible();
 await expect(hero.locator('a[href="https://github.com/pethersonzada"]')).toBeVisible();
 await expect(hero.locator('a[href*="linkedin.com"]')).toBeVisible();
 await expect(hero.locator('a[href$="/curriculo"]')).toBeVisible();
 await contact.getByRole("button",{name:en?"Copy email":"Copiar e-mail"}).click();
 await expect(contact.getByRole("status")).toHaveText(en?"Email copied.":"E-mail copiado.");
 expect(await page.evaluate(()=>window.heroCopied)).toBe("pethersonzada@gmail.com");
 for(const width of [375,768,1366,1440]){
  await page.setViewportSize({width,height:768});await page.reload();await page.evaluate(()=>document.fonts.ready);
  expect(await page.locator("#flagship-title").evaluate(n=>n.getBoundingClientRect().top)).toBeLessThan(744);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  for(const link of await page.locator(".career-hero .route-profile-links a,.career-hero .hero-contact a,.career-hero .hero-contact button").all()){
   const box=await link.boundingBox();expect(box.y+box.height).toBeLessThanOrEqual(768);
  }
 }
});
