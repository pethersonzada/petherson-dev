import {test,expect} from "@playwright/test";
for(const en of [false,true])test("Hero social links, contact and flagship budget "+(en?"EN":"PT"),async({page})=>{
 await page.addInitScript(()=>Object.defineProperty(navigator,"clipboard",{configurable:true,value:{writeText:async v=>{window.heroCopied=v;}}}));
 await page.goto(en?"/en":"/");
 const hero=page.locator(".career-hero"),contact=page.locator("#contato"),social=hero.locator(".route-profile-links");
 await expect(hero.locator(".route-portrait")).toHaveCount(0);
 await expect(hero.locator(".portrait-monogram")).toHaveCount(0);
 await expect(hero.locator(".road-landscape #rota-sky-cuts")).toHaveCount(1);
 await expect(hero.locator(".road-landscape #rota-earth-cuts")).toHaveCount(1);
 await expect(hero.locator(".road-landscape #rota-engraving-edge")).toHaveCount(1);
 for(const selector of ["[data-landscape-edge]","[data-landscape-fill]"])await expect(hero.locator(selector)).not.toHaveCSS("fill","none");
 await expect(hero.locator("[data-landscape-road]")).not.toHaveCSS("stroke","none");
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
  const art=await hero.locator(".road-landscape").boundingBox(),copy=await hero.locator(".route-hero-copy").boundingBox(),index=await page.locator(".route-index").boundingBox(),links=await social.boundingBox();
  if(width<900){expect(copy.y+copy.height).toBeLessThanOrEqual(art.y+1);expect(art.width).toBeCloseTo(width<760?width:544,0);expect(art.height/art.width).toBeCloseTo(5/9,2);if(width>=760)expect(art.x+art.width/2).toBeCloseTo(width/2,0);}
  else expect(art.x).toBeGreaterThanOrEqual(copy.x+copy.width-1);
  expect(index.y-Math.max(art.y+art.height,links.y+links.height)).toBeGreaterThanOrEqual(24);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  if(width===390||width===1366){
   expect(index.y+index.height).toBeLessThanOrEqual(height);
   for(const selector of ["h1",".hero-eyebrow",".hero-stack-line",".hero-ci-line"]){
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
 const lead=page.locator(".route-hero-copy .lead");
 const original=await lead.textContent();
 for(const text of [original+" "+original.slice(0,Math.ceil(original.length*.4)),"A","W".repeat(200)]){
  await lead.evaluate((element,text)=>{element.textContent=text;},text);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
 }
});

for(const en of [false,true])for(const colorScheme of ["light","dark"])for(const [width,height] of [[390,844],[768,900],[1366,768]])test("Complete first fold "+(en?"EN":"PT")+" "+colorScheme+" "+width,async({page})=>{
 await page.setViewportSize({width,height});await page.emulateMedia({colorScheme,reducedMotion:"reduce"});await page.goto(en?"/en":"/");await page.evaluate(()=>document.fonts.ready);
 await expect(page.locator("html")).toHaveAttribute("data-theme",colorScheme);
 for(const selector of [".career-hero h1",".hero-eyebrow",".hero-stack-line",".hero-ci-line",".career-hero .primary",".career-hero a[download]",".hero-contact a[href^='mailto:']",".hero-contact button","#projects-title"])await expect(page.locator(selector)).toBeInViewport({ratio:1});
 // WebKit arredonda a área de interseção do SVG; verifique seus limites reais.
 const engraving=page.locator(".road-landscape");await expect(engraving).toBeVisible();
 const art=await engraving.boundingBox();expect(art).not.toBeNull();
 expect(art.y).toBeGreaterThanOrEqual(0);expect(art.y+art.height).toBeLessThanOrEqual(height);
 expect(Math.round(art.x)).toBeGreaterThanOrEqual(0);expect(Math.round(art.x+art.width)).toBeLessThanOrEqual(width);
 expect(art.height/art.width).toBeCloseTo(5/9,2);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
});
