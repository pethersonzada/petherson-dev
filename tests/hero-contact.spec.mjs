import {test,expect} from "@playwright/test";
for(const en of [false,true])test("Hero contact, proof, portrait and flagship budget "+(en?"EN":"PT"),async({page})=>{
 await page.addInitScript(()=>Object.defineProperty(navigator,"clipboard",{configurable:true,value:{writeText:async v=>{window.heroCopied=v;}}}));
 await page.goto(en?"/en":"/");
 const hero=page.locator(".career-hero"),contact=hero.locator(".hero-contact");
 await expect(hero.locator(".hero-proof-line")).toContainText(en?"3 browsers":"3 navegadores");
 const portraitExists=await page.request.get("/profile.jpg").then(r=>r.ok());
 await expect(hero.locator(".route-portrait")).toHaveCount(portraitExists?1:0);
 if(portraitExists)await expect(hero.locator(".route-portrait img")).toBeVisible();
 await expect(hero.locator(".portrait-monogram")).toHaveCount(0);
 await expect(hero.locator(".road-landscape #rota-sky-cuts")).toHaveCount(1);
 await expect(hero.locator(".road-landscape #rota-earth-cuts")).toHaveCount(1);
 await expect(hero.locator(".road-landscape #rota-engraving-edge")).toHaveCount(1);
 for(const selector of ["[data-road-edge]","[data-road-fill]","[data-road-marking]"])await expect(hero.locator(".route-continuation "+selector)).toHaveCSS("stroke","none");
 await expect(contact.locator('a[href="mailto:pethersonzada@gmail.com"]')).toBeVisible();
 await expect(hero.locator('a[href="https://github.com/pethersonzada"]')).toBeVisible();
 await expect(hero.locator('a[href*="linkedin.com"]')).toBeVisible();
 await expect(hero.locator('a[href$="/curriculo"]')).toBeVisible();
 await contact.getByRole("button",{name:en?"Copy email":"Copiar e-mail"}).click();
 await expect(contact.getByRole("status")).toHaveText(en?"Email copied.":"E-mail copiado.");
 expect(await page.evaluate(()=>window.heroCopied)).toBe("pethersonzada@gmail.com");
 for(const width of [375,768,1366,1440]){
  await page.setViewportSize({width,height:768});await page.reload();await page.evaluate(()=>document.fonts.ready);await expect(page.locator(".route-progress")).toHaveAttribute("data-ready","true");
  expect(await page.locator("#flagship-title").evaluate(n=>n.getBoundingClientRect().top)).toBeLessThan(744);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  const contactBox=await contact.boundingBox(),indexBox=await page.locator(".route-index").boundingBox();
  expect(indexBox.y-contactBox.y-contactBox.height).toBeGreaterThanOrEqual(32);
  const art=await page.locator(".road-landscape").boundingBox();
  if(width<1000)expect(art.y-contactBox.y-contactBox.height).toBeGreaterThanOrEqual(12);
  expect(indexBox.y-art.y-art.height).toBeGreaterThanOrEqual(32);
  const collisions=await page.evaluate(()=>{const track=document.querySelector("[data-road-edge]");if(!track?.getAttribute("d"))throw Error("Road geometry missing");const m=track.getScreenCTM();if(!m)throw Error("Road transform missing");const r=[...document.querySelectorAll(".hero-contact,.career-hero .actions,.route-index h2,.route-index a")].map(n=>n.getBoundingClientRect());const len=track.getTotalLength();return Array.from({length:161},(_,i)=>{const p=track.getPointAtLength(len*i/160);return new DOMPoint(p.x,p.y).matrixTransform(m);}).filter(p=>r.some(b=>p.x>b.left-4&&p.x<b.right+4&&p.y>b.top-4&&p.y<b.bottom+4)).map(p=>[p.x,p.y]);});expect(collisions).toEqual([]);
  for(const link of await page.locator(".career-hero .route-profile-links a,.career-hero .hero-contact a,.career-hero .hero-contact button").all()){
   const box=await link.boundingBox();expect(box.y+box.height).toBeLessThanOrEqual(768);
  }
 }
});
