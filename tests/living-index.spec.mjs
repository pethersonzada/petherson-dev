import {test,expect} from "@playwright/test";
for(const en of [false,true])for(const width of [390,1366])test("Índice vivo: seleção, teclado, destino e imagens "+(en?"EN":"PT")+" "+width,async({page})=>{
 await page.setViewportSize({width,height:900});
 await page.emulateMedia({reducedMotion:"reduce"});
 await page.goto(en?"/en":"/");
 const index=page.locator(".living-index"),buttons=index.getByRole("button"),preview=index.locator(".intro-preview");
 await expect(buttons).toHaveCount(6);
 for(const [i,slug] of ["bevans","devproof","rm-control","marketplace-de-servicos","helpdesk-ti","face-recognition"].entries()){
  await buttons.nth(i).focus();await page.keyboard.press("Enter");
  await expect(buttons.nth(i)).toHaveAttribute("aria-pressed","true");
  await expect(index.locator("button[aria-pressed=true]")).toHaveCount(1);
  await expect(preview).toHaveAttribute("href",new RegExp("/projetos/"+slug+"/?$"));
  await expect(preview.locator(".product-art")).toHaveAttribute("data-product",slug);
  await expect(page.locator(".living-index-frame")).toHaveCSS("animation-name","none");
  for(const img of await preview.locator("img").all()){await img.scrollIntoViewIfNeeded();await expect.poll(()=>img.evaluate(n=>n.complete&&n.naturalWidth>0)).toBe(true);}
 }
 await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
 await preview.focus();await page.keyboard.press("Enter");await expect(page).toHaveURL(/\/projetos\/face-recognition\/?$/);
 await expect(page.locator(".experience-case")).toHaveAttribute("data-product","face-recognition");
});
