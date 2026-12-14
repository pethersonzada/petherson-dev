import {test,expect} from "@playwright/test";
const slugs=["bevans","devproof","rm-control","marketplace-de-servicos","helpdesk-ti","face-recognition"];
for(const en of [false,true])for(const width of [1440,390])test("Product discovery and case narrative "+(en?"EN":"PT")+" "+width,async({page})=>{
 const prefix=en?"/en":"";await page.setViewportSize({width,height:width===390?844:900});await page.emulateMedia({reducedMotion:"reduce"});
 await page.goto(prefix||"/");await expect(page.locator(".experience-home h1")).toContainText("Miguel");await expect(page.locator(".experience-home h1")).toContainText("Petherson");await expect(page.locator("#sobre > div > p")).toHaveCount(2);await expect(page.locator(".hero-contact a[href^='mailto:']")).toBeVisible();await expect(page.locator("a[download]")).toBeVisible();
 await page.goto(prefix+"/projetos");await expect(page.locator(".showcase-card")).toHaveCount(6);await expect(page.locator("#ci-publico")).toHaveCount(0);await expect(page.locator(".secondary-discovery .case-filter")).toBeHidden();
 for(const slug of slugs){await page.locator('.showcase-card[data-product="'+slug+'"] a').click();await expect(page.locator(".experience-case")).toHaveAttribute("data-product",slug);await expect(page.locator(".product-opening h1")).toBeVisible();await expect(page.locator(".product-actions a[href*='github.com']")).toBeVisible();await expect(page.locator(".opening-role")).toBeVisible();await expect(page.locator("#detalhes")).not.toHaveAttribute("open","");
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  const buttons=page.locator(".walkthrough-controls button,.cinema-reel button");if(await buttons.count()>1){await buttons.nth(1).click();await expect(buttons.nth(1)).toHaveAttribute("aria-pressed","true");}
  await page.locator("#detalhes>summary").click();await expect(page.locator("#evidencias")).toBeVisible();await expect(page.locator("#codigo .case-source-list a").first()).toBeVisible();
  await page.locator(".case-breadcrumb").click();await expect(page.locator(".showcase-card")).toHaveCount(6);
 }
});

for(const en of [false,true])for(const scheme of ["light","dark"])for(const width of [1440,390])test("Finishing: typography, palette, disclosure "+(en?"EN":"PT")+" "+scheme+" "+width,async({page})=>{
 await page.setViewportSize({width,height:width===390?844:900});await page.emulateMedia({colorScheme:scheme,reducedMotion:"no-preference"});
 await page.goto(en?"/en":"/");await page.evaluate(()=>document.fonts.ready);
 const heading=page.locator(".home-intro h1"),name=heading.locator(":scope > span").first();
 await expect.poll(()=>name.evaluate(n=>getComputedStyle(n).clipPath)).toBe("none");
 const style=await heading.evaluate(n=>({font:getComputedStyle(n).fontFamily,weight:getComputedStyle(n).fontWeight,size:parseFloat(getComputedStyle(n).fontSize),line:parseFloat(getComputedStyle(n).lineHeight),overflow:getComputedStyle(n).overflow}));
 expect(style.font.startsWith("system-ui")).toBe(true);expect(style.weight).toBe("780");expect(style.size).toBeGreaterThanOrEqual(width===390?44:96);expect(style.size).toBeLessThanOrEqual(width===390?64:120);
 const bounds=await heading.evaluate(n=>({width:innerWidth,heading:n.getBoundingClientRect().toJSON(),words:[...n.children].map(s=>s.getBoundingClientRect().toJSON()),scrollWidth:document.documentElement.scrollWidth}));expect(bounds.scrollWidth).toBeLessThanOrEqual(width);for(const word of bounds.words){expect(word.left).toBeGreaterThanOrEqual(0);expect(word.right).toBeLessThanOrEqual(bounds.width+1);expect(word.top).toBeGreaterThanOrEqual(bounds.heading.top-1);expect(word.bottom).toBeLessThanOrEqual(bounds.heading.bottom+1);}expect(style.line/style.size).toBeGreaterThanOrEqual(1.09);expect(style.overflow).toBe("visible");
 await expect(page.locator("body")).toHaveCSS("background-color",scheme==="light"?"rgb(242, 239, 228)":"rgb(21, 28, 35)");
 expect(await page.locator("body").evaluate(n=>getComputedStyle(n).fontFamily)).toMatch(/Geist/i);
 await expect(page.locator("header dialog,header input[type=search],header [aria-keyshortcuts]")).toHaveCount(0);
 const toggle=page.locator(".mobile-menu-toggle"),nav=page.locator("#main-navigation");
 if(width===390){await expect(nav).toBeHidden();await toggle.click();await expect(nav).toBeVisible();await expect(nav.locator("a")).toHaveCount(4);await page.keyboard.press("Escape");await expect(nav).toBeHidden();await expect(toggle).toBeFocused();}
 else{await expect(nav).toBeVisible();await expect(toggle).toBeHidden();}
 await page.goto((en?"/en":"")+"/projetos/bevans");const details=page.locator("#detalhes");await expect(details).toHaveCSS("border-top-width","0px");await expect(details).toHaveCSS("border-left-width","0px");await expect(details).toHaveCSS("border-top-left-radius","0px");
 const title=await page.locator(".product-opening h1").evaluate(n=>parseFloat(getComputedStyle(n).fontSize));expect(title).toBeGreaterThanOrEqual(36);expect(title).toBeLessThanOrEqual(56);
});

for(const en of [false,true])test("Product images use responsive local assets and only the opening image has high priority "+(en?"EN":"PT"),async({page})=>{
 const prefix=en?"/en":"";await page.setViewportSize({width:390,height:844});await page.emulateMedia({reducedMotion:"reduce"});
 for(const path of [prefix||"/",prefix+"/projetos",...slugs.map(s=>prefix+"/projetos/"+s)]){
  await page.goto(path);
  const hero=page.locator("main img[fetchpriority=high]");await expect(hero).toHaveCount(1);await expect(hero).toHaveAttribute("loading","eager");
  if(path===prefix+"/projetos"){const montage=page.locator(".showcase-card").first().locator(".product-art img");await expect(montage).toHaveCount(3);for(const image of await montage.all())await expect(image).toHaveAttribute("loading","eager");await expect(montage.last()).toHaveAttribute("fetchpriority","high");}
  for(const image of await page.locator(".product-art img,.intro-preview img,.story-screen img,.walkthrough-images img,.cinema-visual img").all()){
   await expect(image).toHaveAttribute("srcset",/\/cases\/optimized\//);await expect(image).toHaveAttribute("sizes",/\S/);
   await image.scrollIntoViewIfNeeded();await expect.poll(()=>image.evaluate(n=>n.complete&&n.naturalWidth>0)).toBe(true);
   const src=await image.evaluate(n=>n.currentSrc);expect(src).toContain("/cases/optimized/");expect((await page.request.get(src)).ok()).toBe(true);
  }
  if(path.includes("/projetos/")){await expect(page.locator(".case-preview-stage > img")).toHaveAttribute("loading","lazy");await expect(page.locator(".case-preview-stage > img")).toHaveAttribute("fetchpriority","low");}
 }
});

for(const en of [false,true])test("Card link names use visible text and keyboard navigation "+(en?"EN":"PT"),async({page})=>{
 const prefix=en?"/en":"";for(const path of [prefix||"/",prefix+"/projetos"]){await page.goto(path);const cards=page.locator(".showcase-card");for(const card of await cards.all()){const link=card.locator(".showcase-link"),name=await card.locator("h2,h3").innerText();await expect(link).toHaveAccessibleName(new RegExp(name));await expect(link).not.toHaveAttribute("aria-label",/./);await expect(link).toHaveAttribute("href",/\/projetos\//);}
 const first=cards.first().locator(".showcase-link");await first.focus();await expect(first).toBeFocused();await page.keyboard.press("Enter");await expect(page).toHaveURL(new RegExp(prefix+"/projetos/bevans/?$"));await expect(page.locator("h1")).toHaveText("BeVans");}
});
