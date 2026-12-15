import {test,expect} from "@playwright/test";
import {heroContract,featuredGap} from "./studio-contract.mjs";
for(const en of [false,true])test("Hero social links, contact and flagship budget "+(en?"EN":"PT"),async({page})=>{
 await page.addInitScript(()=>Object.defineProperty(navigator,"clipboard",{configurable:true,value:{writeText:async v=>{window.heroCopied=v;}}}));
 await page.goto(en?"/en":"/");const hero=page.locator(".studio-opening"),contact=page.locator("#contato");
 await expect(contact.locator('a[href="mailto:pethersonzada@gmail.com"]')).toBeVisible();
 await expect(hero.locator('a[href="https://github.com/pethersonzada"]')).toBeVisible();
 await expect(hero.locator('a[href*="linkedin.com"]')).toBeVisible();
 await expect(hero.locator('a[download]')).toBeVisible();
 await expect(hero.locator('a[href="#projetos"]')).toBeVisible();
 await contact.getByRole("button",{name:en?"Copy email":"Copiar e-mail"}).click();
 await expect(contact.getByRole("status")).toHaveText(en?"Email copied.":"E-mail copiado.");
 expect(await page.evaluate(()=>window.heroCopied)).toBe("pethersonzada@gmail.com");
 for(const width of [360,390,768,1366,1440]){
  const height=width===390?844:768;await page.setViewportSize({width,height});await page.emulateMedia({reducedMotion:"reduce"});await page.reload();await page.evaluate(()=>scrollTo(0,0));
  await heroContract(page,{fullFold:width===390||width===1366});await featuredGap(page);
  for(const link of await hero.locator(".studio-opening-actions a,.studio-hero-social a").all()){const box=await link.boundingBox();expect(Math.round(box.height)).toBeGreaterThanOrEqual(44);}
 }
});
for(const path of ["/","/en"])test("Hero copy reflows with expanded and unbroken text "+path,async({page})=>{
 await page.setViewportSize({width:320,height:800});await page.goto(path);const stack=page.locator(".studio-hero-details p"),original=await stack.textContent();
 for(const text of [original+" "+original.slice(0,Math.ceil(original.length*.4)),"A","W".repeat(200)]){await stack.evaluate((element,text)=>{element.textContent=text;},text);expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);}
});
for(const en of [false,true])for(const colorScheme of ["light","dark"])for(const [width,height] of [[390,844],[768,900],[1366,768]])test("Complete first fold "+(en?"EN":"PT")+" "+colorScheme+" "+width,async({page})=>{
 await page.setViewportSize({width,height});await page.emulateMedia({colorScheme,reducedMotion:"reduce"});await page.goto(en?"/en":"/");
 await expect(page.locator("html")).toHaveAttribute("data-theme",colorScheme);await heroContract(page,{fullFold:true});
 const projects=page.locator(".studio-explore");await projects.focus();await expect(projects).toBeFocused();await page.keyboard.press("Enter");await expect(page).toHaveURL(/#projetos$/);await expect(page.locator("#projects-title")).toBeInViewport({ratio:1});
});
