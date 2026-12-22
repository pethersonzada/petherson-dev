import {test,expect} from "@playwright/test";
import {featured} from "./studio-contract.mjs";

for(const url of ["/","/en"])test("Ícones dos projetos carregam corretamente "+url,async({page})=>{
 await page.goto(url);
 await expect(page.locator(".studio-opening img")).toHaveCount(0);
 const cards=page.locator("#projetos .home-project-row");
 await expect(cards).toHaveCount(featured.length);
 expect(await cards.evaluateAll(nodes=>nodes.map(node=>node.dataset.product))).toEqual(featured);
 await expect(page.locator("main img[fetchpriority=high]")).toHaveCount(0);
 for(const card of await cards.all()){
  const icons=card.locator(".home-project-icon img");
  await expect(icons).toHaveCount(2);
  for(const icon of await icons.all()){
   await expect(icon).toHaveAttribute("loading","lazy");
   await expect(icon).toHaveAttribute("alt","");
   await expect(icon).toHaveAttribute("src",/\/project-icons\/[^/]+\.(?:png|svg)$/);
  }
  const activeIcon=card.locator(".home-project-icon-light");
  await activeIcon.scrollIntoViewIfNeeded();
  await expect(activeIcon).toBeVisible();
  await expect.poll(()=>activeIcon.evaluate(image=>image.complete&&image.naturalWidth>0)).toBe(true);
 }
});
