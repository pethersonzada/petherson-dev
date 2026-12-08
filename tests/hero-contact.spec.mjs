import {test,expect} from "@playwright/test";
for(const en of [false,true])test("Hero social links, contact and flagship budget "+(en?"EN":"PT"),async({page})=>{
 await page.addInitScript(()=>Object.defineProperty(navigator,"clipboard",{configurable:true,value:{writeText:async v=>{window.heroCopied=v;}}}));
 await page.goto(en?"/en":"/");
 const hero=page.locator(".career-hero"),contact=page.locator("#contato"),social=hero.locator(".route-profile-links");
 await expect(hero.locator(".hero-proof-line,.hero-contact,.route-portrait")).toHaveCount(0);
 await expect(hero.locator(".portrait-monogram")).toHaveCount(0);
 await expect(hero.locator(".road-landscape #rota-sky-cuts")).toHaveCount(1);
 await expect(hero.locator(".road-landscape #rota-earth-cuts")).toHaveCount(1);
 await expect(hero.locator(".road-landscape #rota-engraving-edge")).toHaveCount(1);
 for(const selector of ["[data-road-edge]","[data-road-fill]"])await expect(hero.locator(".route-continuation "+selector)).not.toHaveCSS("fill","none");
 await expect(hero.locator(".route-continuation [data-road-marking]")).not.toHaveCSS("stroke","none");
 await expect(contact.locator('a[href="mailto:pethersonzada@gmail.com"]')).toBeVisible();
 await expect(hero.locator('a[href="https://github.com/pethersonzada"]')).toBeVisible();
 await expect(hero.locator('a[href*="linkedin.com"]')).toBeVisible();
 await expect(hero.locator('a[href$="/curriculo"]')).toHaveCount(0);
 await expect(hero.locator('a[download]')).toBeVisible();
 await expect(hero.locator('a[href="#projetos"]')).toBeVisible();
 await contact.getByRole("button",{name:en?"Copy email":"Copiar e-mail"}).click();
 await expect(contact.getByRole("status")).toHaveText(en?"Email copied.":"E-mail copiado.");
 expect(await page.evaluate(()=>window.heroCopied)).toBe("pethersonzada@gmail.com");
 for(const width of [360,393,768,1366,1440]){
  await page.setViewportSize({width,height:768});await page.reload();await page.evaluate(()=>document.fonts.ready);await page.evaluate(()=>scrollTo(0,0));
  if(width<760){await expect(page.locator(".route-progress")).toBeHidden();await expect(page.locator(".route-channel")).toBeHidden();await expect(hero.locator("h1")).toHaveCSS("text-align","left");await expect(hero.locator(".road-landscape")).toBeVisible();expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);continue;}
  await expect(page.locator(".route-progress")).toHaveAttribute("data-ready","true");
  expect(await page.locator("#flagship-title").evaluate(n=>n.getBoundingClientRect().bottom)).toBeLessThanOrEqual(744);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  const contactBox=await social.boundingBox(),indexBox=await page.locator(".route-index").boundingBox();
  expect(indexBox.y-contactBox.y-contactBox.height).toBeGreaterThanOrEqual(32);
  const art=await page.locator(".road-landscape").boundingBox();
  if(width<1000)expect(art.y-contactBox.y-contactBox.height).toBeGreaterThanOrEqual(8);
  expect(indexBox.y-art.y-art.height).toBeGreaterThanOrEqual(32);
  const roadGeometry=await page.evaluate(()=>{
   const track=document.querySelector("[data-road-track]"),edge=document.querySelector("[data-road-edge]"),fill=document.querySelector("[data-road-fill]"),mark=document.querySelector("[data-road-marking]"),art=document.querySelector("[data-landscape-road]"),hero=document.querySelector(".career-hero"),index=document.querySelector(".route-index"),copy=document.querySelector(".route-profile-links");
   const pt=(n,d)=>{const p=n.getPointAtLength(d);return new DOMPoint(p.x,p.y).matrixTransform(n.getScreenCTM());};
   const start=pt(track,0),end=pt(art,0),length=track.getTotalLength(),half=Number(edge.dataset.roadWidth)/2,divider=index.getBoundingClientRect().top,contact=copy.getBoundingClientRect();
   return {join:Math.hypot(start.x-end.x,start.y-end.y),same:mark.getAttribute("d")===track.getAttribute("d"),dash:getComputedStyle(mark).strokeDasharray,layerWidths:[Number(edge.dataset.roadWidth),Number(fill.dataset.roadWidth),parseFloat(getComputedStyle(mark).strokeWidth)],bottom:Math.max(...Array.from({length:1001},(_,i)=>pt(track,length*i/1000)).filter(p=>p.x>document.querySelector(".route-channel").getBoundingClientRect().right+half).map(p=>p.y+half)),divider,overContact:Array.from({length:161},(_,i)=>pt(track,length*i/160)).some(p=>p.x+half>contact.left&&p.x-half<contact.right&&p.y-half<contact.bottom&&p.y+half>contact.top),heroBottom:hero.getBoundingClientRect().bottom};
  });
  expect(roadGeometry.join).toBeLessThan(1);expect(roadGeometry.same).toBe(true);expect(roadGeometry.dash).not.toBe("none");expect(roadGeometry.layerWidths[0]).toBeGreaterThan(roadGeometry.layerWidths[1]);expect(roadGeometry.layerWidths[1]).toBeGreaterThan(roadGeometry.layerWidths[2]);expect(roadGeometry.bottom).toBeLessThanOrEqual(roadGeometry.divider-4);expect(roadGeometry.overContact).toBe(false);
  const collisions=await page.evaluate(()=>{const track=document.querySelector("[data-road-track]");if(!track?.getAttribute("d"))throw Error("Road geometry missing");const m=track.getScreenCTM();if(!m)throw Error("Road transform missing");const r=[...document.querySelectorAll(".route-profile-links,.career-hero .actions,.route-index")].map(n=>n.getBoundingClientRect());const len=track.getTotalLength();return Array.from({length:161},(_,i)=>{const p=track.getPointAtLength(len*i/160);return new DOMPoint(p.x,p.y).matrixTransform(m);}).filter(p=>r.some(b=>p.x>b.left-4&&p.x<b.right+4&&p.y>b.top-4&&p.y<b.bottom+4)).map(p=>[p.x,p.y]);});expect(collisions).toEqual([]);
  for(const link of await page.locator(".career-hero .route-profile-links a").all()){
   const box=await link.boundingBox();expect(box.y+box.height).toBeLessThanOrEqual(768);
  }
 }
});
