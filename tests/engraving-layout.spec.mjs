import {test,expect} from "@playwright/test";
import {heroContract,projectContract,featuredGap,palette} from "./studio-contract.mjs";
for(const width of [375,768,1366,1440,320,760,761,999,1000])for(const en of [false,true])for(const theme of ["light","dark"])test("Product composition and unobstructed content "+width+" "+(en?"EN":"PT")+" "+theme,async({page})=>{
 await page.setViewportSize({width,height:768});await page.emulateMedia({colorScheme:theme,reducedMotion:"reduce"});await page.goto(en?"/en":"/");
 await heroContract(page);await projectContract(page);await featuredGap(page);
 await expect(page.locator("body")).toHaveCSS("background-color",palette[theme]);
 const header=page.locator("header.bar");if(width<900){await expect(header.locator("nav")).toBeHidden();const brand=await header.locator(".brand").boundingBox(),menu=await header.locator(".mobile-menu-toggle").boundingBox();expect(Math.abs(brand.y+brand.height/2-menu.y-menu.height/2)).toBeLessThanOrEqual(2);}
 for(const img of await page.locator(".home-project-thumbnail img:visible").all()){await img.scrollIntoViewIfNeeded();await expect.poll(()=>img.evaluate(n=>n.complete&&n.naturalWidth>0)).toBe(true);}
 await expect(page.locator("#trajetoria li")).toHaveCount(4);await page.locator("footer").scrollIntoViewIfNeeded();await expect(page.locator("footer")).toBeInViewport();
});
test("Static home retains projects, chronology and contact with no JavaScript",async({browser,baseURL})=>{
 const context=await browser.newContext({baseURL,javaScriptEnabled:false,viewport:{width:393,height:700},reducedMotion:"reduce"});
 try{const page=await context.newPage();await page.goto("/");await expect(page.locator("h1")).toBeVisible();await projectContract(page);await expect(page.locator("#trajetoria li")).toHaveCount(4);await expect(page.locator("#contato a[href^='mailto:']")).toBeVisible();for(const card of await page.locator(".home-project-row").all())await expect(card).toHaveCSS("opacity","1");}finally{await context.close();}
});
