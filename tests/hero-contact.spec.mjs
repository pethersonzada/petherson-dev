import {test,expect} from "@playwright/test";
for(const en of [false,true])test("Hero social links, contact and flagship budget "+(en?"EN":"PT"),async({page})=>{
 await page.addInitScript(()=>Object.defineProperty(navigator,"clipboard",{configurable:true,value:{writeText:async v=>{window.heroCopied=v;}}}));
 await page.goto(en?"/en":"/");
 const hero=page.locator(".home-intro"),contact=page.locator("#contato"),social=hero.locator(".route-profile-links");
 await expect(hero.locator(".route-portrait")).toHaveCount(0);
 await expect(hero.locator(".portrait-monogram")).toHaveCount(0);
 await expect(hero.locator(".intro-preview img")).toHaveCount(3);
 await expect(hero.locator(".living-index-controls button[aria-pressed=true]")).toContainText("BeVans");
 await expect(hero.locator(".intro-preview")).toHaveAttribute("href",/\/projetos\/bevans\/?$/);
 await hero.getByRole("button",{name:"DevProof"}).click();
 await expect(hero.locator(".intro-preview img").last()).toHaveAttribute("src",/devproof-resume/);
 await expect(hero.locator(".intro-preview")).toHaveAttribute("href",/\/projetos\/devproof\/?$/);
 await expect(contact.locator('a[href="mailto:pethersonzada@gmail.com"]')).toBeVisible();
 await expect(hero.locator('a[href="https://github.com/pethersonzada"]')).toBeVisible();
 await expect(hero.locator('a[href*="linkedin.com"]')).toBeVisible();
 await expect(hero.locator('a[href$="/curriculo"]')).toHaveCount(0);
 await expect(hero.locator('a[download]')).toBeVisible();
 await expect(hero.locator('a[href="#projetos"]')).toBeVisible();
 await contact.getByRole("button",{name:en?"Copy email":"Copiar e-mail"}).click();
 await expect(contact.getByRole("status")).toHaveText(en?"Email copied.":"E-mail copiado.");
 expect(await page.evaluate(()=>window.heroCopied)).toBe("pethersonzada@gmail.com");
 for(const width of [360,390,768,1366,1440]){
  const height=width===390?844:768;
  await page.setViewportSize({width,height});await page.reload();await page.evaluate(()=>document.fonts.ready);await page.evaluate(()=>scrollTo(0,0));
  await expect(page.locator(".route-progress,.route-channel,.route-van")).toHaveCount(0);
  await expect(hero.locator("h1")).toHaveCSS("text-align","left");
  const art=await hero.locator(".intro-preview").boundingBox(),copy=await hero.locator(".intro-contact").boundingBox(),index=await page.locator(".showcase-heading").boundingBox(),links=await social.boundingBox();
  if(width<=900){expect(copy.y+copy.height).toBeLessThanOrEqual(art.y+1);}
  else {expect(art.x).toBeGreaterThanOrEqual(copy.x+copy.width-1);}
  expect(art.width).toBeGreaterThan(100);expect(art.height).toBeGreaterThan(100);
  expect(index.y-Math.max(art.y+art.height,links.y+links.height)).toBeGreaterThanOrEqual(24);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  if(width===390||width===1366){
   await expect(hero.locator('a[href="#projetos"]')).toBeInViewport({ratio:1});
   for(const selector of ["h1",".intro-top",".hero-stack-line"]){
    await expect(hero.locator(selector)).toBeInViewport({ratio:1});
   }
  }
  for(const link of await hero.locator(".actions a,.route-profile-links a,.hero-contact a,.hero-contact button").all()){
   const box=await link.boundingBox();expect(Math.round(box.height)).toBeGreaterThanOrEqual(44);expect(box.y+box.height).toBeLessThanOrEqual(height);
  }
 }
});

for(const path of ["/","/en"])test("Hero copy reflows with expanded and unbroken text "+path,async({page})=>{
 await page.setViewportSize({width:320,height:800});
 await page.goto(path);
 const stack=page.locator(".intro-contact .hero-stack-line");
 const original=await stack.textContent();
 for(const text of [original+" "+original.slice(0,Math.ceil(original.length*.4)),"A","W".repeat(200)]){
  await stack.evaluate((element,text)=>{element.textContent=text;},text);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
 }
});

for(const en of [false,true])for(const colorScheme of ["light","dark"])for(const [width,height] of [[390,844],[768,900],[1366,768]])test("Complete first fold "+(en?"EN":"PT")+" "+colorScheme+" "+width,async({page})=>{
 await page.setViewportSize({width,height});await page.emulateMedia({colorScheme,reducedMotion:"reduce"});await page.goto(en?"/en":"/");await page.evaluate(()=>document.fonts.ready);
 await expect(page.locator("html")).toHaveAttribute("data-theme",colorScheme);
 for(const selector of [".home-intro h1",".intro-top",".hero-stack-line",".home-intro .primary",".home-intro a[download]",".hero-contact a[href^='mailto:']",".hero-contact button"])await expect(page.locator(selector)).toBeInViewport({ratio:1});
 // WebKit arredonda a área de interseção do SVG; verifique seus limites reais.
 const engraving=page.locator(".intro-preview");await expect(engraving).toBeVisible();
 const art=await engraving.boundingBox();expect(art).not.toBeNull();
 expect(art.y).toBeGreaterThanOrEqual(0);
 expect(Math.round(art.x)).toBeGreaterThanOrEqual(0);expect(Math.round(art.x+art.width)).toBeLessThanOrEqual(width);
 await expect(page.locator(".living-index-controls button")).toHaveCount(3);
 await page.locator(".intro-preview").scrollIntoViewIfNeeded();await expect(page.locator(".intro-preview")).toBeInViewport();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
 const projects=page.locator(".home-intro a[href=\"#projetos\"]");await projects.focus();await expect(projects).toBeFocused();await page.keyboard.press("Enter");await expect(page).toHaveURL(/#projetos$/);await expect(page.locator("#projects-title")).toBeInViewport({ratio:1});
});
