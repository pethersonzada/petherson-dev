import {test,expect} from "@playwright/test";
for(const en of [false,true])test("BeVans preview and viewport-driven gallery "+(en?"EN":"PT"),async({page,browser})=>{
 const route=(en?"/en":"")+"/projetos/bevans";
 await page.setViewportSize({width:393,height:500});
 await page.goto(route);
 const main=page.locator(".case-preview-stage > img");
 const opening=page.locator(".product-art-hero img[fetchpriority=high]");
 await expect(opening).toHaveCount(1);await expect(opening).toHaveAttribute("loading","eager");
 await expect(main).toHaveAttribute("fetchpriority","low");await expect(main).toHaveAttribute("loading","lazy");
 const gallery=page.locator("#telas .case-thumb");
 await expect(gallery).toHaveCount(12);
 // At the top the below-fold gallery has only intrinsic-size placeholders.
 await expect(page.locator("#telas .case-deferred-placeholder")).toHaveCount(12);
 for(const trigger of await gallery.all()){
  const image=await trigger.locator("img").first().elementHandle();
  await image.scrollIntoViewIfNeeded();
  await expect.poll(()=>image.evaluate(img=>img.isConnected&&img.complete&&img.naturalWidth>0&&!img.currentSrc.startsWith("data:"))).toBe(true);
  await image.dispose();
 }
 await gallery.first().click();
 await expect.poll(()=>main.evaluate(img=>img.complete&&img.naturalWidth>0)).toBe(true);
 const zoom=page.locator("#telas .case-zoom-trigger");await zoom.click();
 await expect(page.locator(".gallery-dialog img")).toBeVisible();
 await page.keyboard.press("Escape");
 await expect(zoom).toBeFocused();
 const context=await browser.newContext({javaScriptEnabled:false,viewport:{width:393,height:700}});
 try{const noJS=await context.newPage();await noJS.goto(route);const first=noJS.locator("#telas .case-thumb noscript img").first();await first.scrollIntoViewIfNeeded();await expect(first).toBeVisible();await expect.poll(()=>first.evaluate(img=>img.complete&&img.naturalWidth>0)).toBe(true);await expect(noJS.locator("#telas noscript a")).toHaveCount(12);}
 finally{await context.close();}
});
