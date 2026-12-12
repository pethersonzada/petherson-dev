import {test,expect} from "@playwright/test";
for(const width of [375,768,1366,1440,320,760,761,999,1000])for(const en of [false,true])for(const theme of ["light","dark"])test("Product composition and unobstructed content "+width+" "+(en?"EN":"PT")+" "+theme,async({page})=>{
 await page.setViewportSize({width,height:768});await page.emulateMedia({colorScheme:theme,reducedMotion:"reduce"});await page.goto(en?"/en":"/");await page.evaluate(()=>document.fonts.ready);
 const art=page.locator(".intro-preview"),copy=page.locator(".intro-contact");
 await expect(art).toBeVisible();await expect(art.locator("img")).toHaveCount(2);
 await expect(art.locator(".intro-web img")).toHaveAttribute("src",/devproof-resume/);
 await expect(art.locator(".intro-phone img")).toHaveAttribute("src",/bevans-navegacao-clara/);
 await expect(page.locator(".route-progress,.route-channel,.route-van,.road-landscape")).toHaveCount(0);
 const a=await art.boundingBox(),c=await copy.boundingBox();
 if(width<=600){expect(c.y+c.height).toBeLessThanOrEqual(a.y+1);expect(a.height/a.width).toBeCloseTo(1/1.9,2);}
 else{expect(a.x).toBeGreaterThanOrEqual(c.x+c.width-1);expect(a.height/a.width).toBeCloseTo(1/2.3,2);}
 expect(Math.round(a.x)).toBeGreaterThanOrEqual(0);expect(Math.round(a.x+a.width)).toBeLessThanOrEqual(width);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
 const header=page.locator("header.bar");if(width<900){await expect(header.locator("nav")).toBeHidden();const brand=await header.locator(".brand").boundingBox(),menu=await header.locator(".mobile-menu-toggle").boundingBox();expect(Math.abs(brand.y+brand.height/2-menu.y-menu.height/2)).toBeLessThanOrEqual(2);}
 await expect(page.locator("body")).toHaveCSS("background-color",theme==="dark"?"rgb(18, 17, 16)":"rgb(251, 249, 245)");
 await expect(page.locator(".home-work .showcase-card")).toHaveCount(3);
 for(const card of await page.locator(".home-work .showcase-card").all()){await expect(card.locator("a")).toHaveCount(1);await expect(card.locator("a")).toBeVisible();}
 const images=art.locator("img");for(const img of await images.all())await expect.poll(()=>img.evaluate(n=>n.complete&&n.naturalWidth>0)).toBe(true);
 await expect(page.locator("#trajetoria li")).toHaveCount(4);await page.locator("footer").scrollIntoViewIfNeeded();await expect(page.locator("footer")).toBeInViewport();
});
test("Static home retains projects, chronology and contact with no JavaScript",async({browser})=>{
 const context=await browser.newContext({javaScriptEnabled:false,viewport:{width:393,height:700},reducedMotion:"reduce"});
 try{const page=await context.newPage();await page.goto("/");await expect(page.locator("h1")).toBeVisible();await expect(page.locator(".home-work .showcase-card")).toHaveCount(3);await expect(page.locator("#trajetoria li")).toHaveCount(4);await expect(page.locator("#contato a[href^='mailto:']")).toBeVisible();for(const card of await page.locator(".home-work .showcase-card").all())await expect(card).toHaveCSS("opacity","1");}finally{await context.close();}
});
