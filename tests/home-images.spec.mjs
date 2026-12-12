import {test,expect} from "@playwright/test";
import {homeImageVariants} from "../src/app/components/homeImageVariants.mjs";
for(const url of ["/","/en"])test("Home screenshots use build-time responsive derivatives "+url,async({page})=>{
 await page.goto(url);
 const showcase=page.locator(".bevans-showcase img");
 await expect(showcase.first()).toHaveAttribute("loading","eager");
 await expect(showcase.first()).toHaveAttribute("fetchpriority","high");
 await expect(showcase.nth(1)).toHaveAttribute("loading","lazy");
 await expect(page.locator("main img[fetchpriority=high]")).toHaveCount(1);
 for(const [file,widths] of Object.entries(homeImageVariants)){
  const image=page.locator('main img[src$="/cases/'+file+'"]');
  await expect(image).toHaveCount(1);
  await expect(image).toHaveAttribute("srcset",new RegExp("optimized/"+file.replace(".","\\.")+"-"));
  await expect(image).toHaveAttribute("sizes",/\S/);
  const srcset=await image.getAttribute("srcset");
  expect(srcset.split(", ").length).toBe(widths.length);
  await image.scrollIntoViewIfNeeded();
  await expect.poll(()=>image.evaluate(n=>n.complete&&n.naturalWidth>0)).toBe(true);
  const current=await image.evaluate(n=>n.currentSrc);
  expect(current).toContain("/cases/optimized/");
  const response=await page.request.get(current);
  expect(response.status()).toBe(200);expect(response.headers()["content-type"]).toContain("image/webp");
 }
});
