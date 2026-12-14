import {test,expect} from "@playwright/test";
import {productImageVariants} from "../src/app/components/homeImageVariants.mjs";
for(const url of ["/","/en"])test("Home screenshots use build-time responsive derivatives "+url,async({page})=>{
 await page.goto(url);
 await expect(page.locator(".studio-opening img")).toHaveCount(0);
 const showcase=page.locator(".spread-phones .spread-art img");
 await expect(showcase).toHaveCount(3);
 await expect(showcase.first()).toHaveAttribute("loading","eager");
 await expect(showcase.first()).toHaveAttribute("fetchpriority","high");
 await expect(showcase.nth(1)).toHaveAttribute("fetchpriority","low");
 await expect(page.locator("main img[fetchpriority=high]")).toHaveCount(1);
 const files=["devproof-resume.jpg","bevans-navegacao-clara-demo.jpg","bevans-painel-atual-demo.jpg","bevans-rota-escura-demo.jpg","devproof-home.jpg","rm-control-overview.jpg","rm-control-import.jpg","rm-control-tickets.jpg"];
 for(const file of files){
  const images=page.locator('main img[src$="/cases/'+file+'"]');
  expect(await images.count()).toBeGreaterThan(0);
  for(const image of await images.all()){
   await expect(image).toHaveAttribute("srcset",new RegExp("optimized/"+file.replace(".","\\.")+"-"));
   await expect(image).toHaveAttribute("sizes",/\S/);
   expect((await image.getAttribute("srcset")).split(", ").length).toBe(productImageVariants[file].length);
   await image.scrollIntoViewIfNeeded();await expect.poll(()=>image.evaluate(n=>n.complete&&n.naturalWidth>0)).toBe(true);
   const current=await image.evaluate(n=>n.currentSrc);expect(current).toContain("/cases/optimized/");
   const response=await page.request.get(current);expect(response.status()).toBe(200);expect(response.headers()["content-type"]).toContain("image/webp");
  }
 }
});
