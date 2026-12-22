import {expect} from "@playwright/test";
export const featured=["bevans","foreword","guardsent","mercavilo","rm-control","devproof","face-recognition"];
export const allCases=["bevans","devproof","rm-control","marketplace-de-servicos","helpdesk-ti","face-recognition"];
export const palette={light:"rgb(244, 245, 247)",dark:"rgb(20, 20, 25)"};
export async function settled(page){
 await page.evaluate(()=>document.fonts.ready);
 await page.locator(".studio-opening").evaluate(async el=>{await Promise.allSettled(el.getAnimations({subtree:true}).map(a=>a.finished));});
}
export async function heroContract(page,{fullFold=false}={}){
 await settled(page);
 const hero=page.locator(".studio-opening");
 await expect(hero.locator("h1")).toHaveText("Miguel Petherson.");
 await expect(hero.locator("svg,canvas,img,input,figure")).toHaveCount(0);
 await expect(hero.locator(".studio-opening-actions a")).toHaveCount(2);
 await expect(hero.locator(".studio-hero-social a")).toHaveCount(2);
 const result=await hero.evaluate(el=>{
  const mid=document.documentElement.clientWidth/2;
  const delta=r=>r.left+r.width/2-mid;
  const selectors=["h1",".studio-location",".studio-role",".studio-hero-details p",".studio-opening-actions",".studio-hero-social"];
  const centers=selectors.map(s=>{const n=el.querySelector(s),r=document.createRange();r.selectNodeContents(n);let text=r.getBoundingClientRect();if(n.matches(".studio-opening-actions,.studio-hero-social")){const rects=[...n.children].map(c=>c.getBoundingClientRect()),left=Math.min(...rects.map(r=>r.left)),right=Math.max(...rects.map(r=>r.right));text={left,width:right-left};}return {selector:s,box:delta(n.getBoundingClientRect()),text:delta(text)};});
  const h=getComputedStyle(el.querySelector("h1"));
  return {centers,font:h.fontFamily,weight:h.fontWeight,overflow:document.documentElement.scrollWidth>document.documentElement.clientWidth};
 });
 expect(result.font).toMatch(/^system-ui/);expect(result.weight).toBe("780");
 for(const x of result.centers){expect(Math.abs(x.box),x.selector+" box").toBeLessThanOrEqual(2);expect(Math.abs(x.text),x.selector+" text").toBeLessThanOrEqual(2);}
 expect(result.overflow).toBe(false);
 if(fullFold)for(const selector of ["h1",".studio-location",".studio-role",".studio-hero-details",".studio-opening-actions",".studio-hero-social"]){await expect(hero.locator(selector)).toBeInViewport({ratio:.98});}
}
export async function projectContract(page,catalog=false){
 if(!catalog){
  const cards=page.locator(".home-project-row");
  expect(await cards.evaluateAll(nodes=>nodes.map(n=>n.dataset.product))).toEqual(featured);
  for(const card of await cards.all()){
   await expect(card.locator("h3 a")).toBeVisible();
   const href=await card.locator("h3 a").getAttribute("href");
   await expect(card.locator(".home-project-thumbnail")).toHaveAttribute("href",href);
   await expect(card.locator(".home-project-icon img")).toHaveCount(2);
   const theme=await page.locator("html").getAttribute("data-theme");
   await expect(card.locator(".home-project-icon-"+theme)).toBeVisible();
   await expect(card.locator(".home-project-icon-"+(theme==="dark"?"light":"dark"))).toBeHidden();
   const box=await card.boundingBox();expect(box.height).toBeLessThan(150);
  }
  return;
 }
 const cards=page.locator(".studio-spread");
 expect(await cards.evaluateAll(nodes=>nodes.map(n=>n.dataset.product))).toEqual(catalog?allCases:featured);
 for(const card of await cards.all()){
  expect(await card.locator(".spread-title").evaluate(n=>n.tagName)).toBe(catalog?"H2":"H3");
  await expect(card.locator(".spread-title a")).toBeVisible();
  const href=await card.locator(".spread-title a").getAttribute("href");
  expect(href).toMatch(/\/projetos\/[^/]+\/$/);
  await expect(card.locator(".spread-art")).toHaveAttribute("href",href);
  await expect(card.locator(".spread-link")).toHaveAttribute("href",href);
  expect(await card.locator(".spread-art img").count()).toBeGreaterThan(0);
 }
}
export async function featuredGap(page){
 const heading=page.locator(".studio-work-heading"),card=page.locator('.home-project-row[data-product="bevans"]');
 await expect(heading).toBeVisible();await expect(card).toBeVisible();
 const a=await heading.boundingBox(),b=await card.boundingBox();expect(b.y-a.y-a.height).toBeGreaterThanOrEqual(23.9);
 await expect(heading.locator("a")).toHaveCount(1);
}
