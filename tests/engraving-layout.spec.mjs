import {test,expect} from "@playwright/test";
for(const width of [375,768,1366,1440,320,760,761,999,1000])for(const en of [false,true])for(const theme of ["light","dark"])test("Engraving and unobstructed content "+width+" "+(en?"EN":"PT")+" "+theme,async({page})=>{
 await page.setViewportSize({width,height:768});await page.emulateMedia({colorScheme:theme,reducedMotion:"reduce"});await page.goto(en?"/en":"/");await page.evaluate(()=>document.fonts.ready);
 const art=page.locator(".road-landscape"),copy=page.locator(".route-hero-copy");
 await expect(art).toBeVisible();await expect(art.locator("[data-engraving-layer]")).toHaveCount(6);await expect(art.locator("[data-landscape-road]")).toHaveCount(1);
 await expect(page.locator(".route-progress,.route-channel,.route-van")).toHaveCount(0);
 const a=await art.boundingBox(),c=await copy.boundingBox();
 if(width<900){expect(Math.abs(a.x)).toBeLessThanOrEqual(1);expect(Math.abs(a.width-width)).toBeLessThanOrEqual(1);expect(a.height/768).toBeCloseTo(.4,2);expect(a.y+a.height).toBeLessThanOrEqual(c.y+1);}
 else{expect(a.x).toBeGreaterThanOrEqual(c.x+c.width-1);expect(Math.abs(a.x+a.width-width)).toBeLessThanOrEqual(1);}
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
 const header=page.locator("header.bar");if(width<900){await expect(header.locator("nav")).toBeHidden();const brand=await header.locator(".brand").boundingBox(),menu=await header.locator(".quick-trigger").boundingBox();expect(Math.abs(brand.y+brand.height/2-menu.y-menu.height/2)).toBeLessThanOrEqual(2);}
 await expect(page.locator(".gouge-divider")).toHaveCount(2);
 for(const card of await page.locator(".route-projects article").all()){await expect(card.locator("a")).toHaveCount(1);await expect(card.locator("a")).toBeVisible();}
 const images=await page.locator(".bevans-showcase img").evaluateAll(nodes=>nodes.map(n=>({width:n.getBoundingClientRect().width,height:n.getBoundingClientRect().height})));
 expect(images).toHaveLength(2);expect(images.every(n=>n.width>=100&&n.height>=240)).toBe(true);
 await expect(page.locator("#trajetoria li")).toHaveCount(4);await page.locator("footer").scrollIntoViewIfNeeded();await expect(page.locator("footer")).toBeInViewport();
});
test("Static home retains projects, chronology and contact with no JavaScript",async({browser})=>{
 const context=await browser.newContext({javaScriptEnabled:false,viewport:{width:393,height:700},reducedMotion:"reduce"});
 try{const page=await context.newPage();await page.goto("/");await expect(page.locator("h1")).toBeVisible();await expect(page.locator(".route-projects article")).toHaveCount(3);await expect(page.locator("#trajetoria li")).toHaveCount(4);await expect(page.locator("#contato a[href^='mailto:']")).toBeVisible();for(const card of await page.locator(".route-projects article").all())await expect(card).toHaveCSS("opacity","1");}finally{await context.close();}
});
