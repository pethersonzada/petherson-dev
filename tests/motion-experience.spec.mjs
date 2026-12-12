import {test,expect} from "@playwright/test";
for(const en of [false,true]){
 test("Motion follows scrolling without changing the layout "+(en?"EN":"PT"),async({page})=>{
  await page.setViewportSize({width:390,height:844});
  await page.emulateMedia({reducedMotion:"no-preference"});
  await page.goto(en?"/en":"/");
  const bar=page.locator(".motion-reading-progress"),art=page.locator(".intro-preview");
  await expect(bar).toHaveAttribute("aria-hidden","true");
  await expect(bar).toHaveCSS("pointer-events","none");
  const original=await art.boundingBox();
  await page.evaluate(()=>scrollTo(0,240));
  await expect.poll(()=>art.evaluate(n=>parseFloat(n.style.getPropertyValue("--motion-sky")))).toBeGreaterThan(0);
  await expect.poll(()=>bar.evaluate(n=>new DOMMatrixReadOnly(getComputedStyle(n).transform).a)).toBeGreaterThan(0);
  const moved=await art.boundingBox();expect(moved.width).toBeCloseTo(original.width,2);expect(moved.height).toBeCloseTo(original.height,2);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  await page.emulateMedia({reducedMotion:"reduce"});
  await expect.poll(()=>art.evaluate(n=>getComputedStyle(n.querySelector(".intro-phone")).translate)).toBe("none");
  await expect(page.locator(".home-intro h1>span:first-child")).toHaveCSS("animation-name","none");
 });
}
test("Pointer feedback is optional and keyboard navigation remains available",async({page})=>{
 await page.setViewportSize({width:1366,height:768});
 await page.emulateMedia({reducedMotion:"no-preference"});
 await page.goto("/");
 const card=page.locator(".showcase-card").first();
 await card.scrollIntoViewIfNeeded();await card.hover();
 await expect(card).toHaveAttribute("data-motion-pointer","");
 await expect.poll(()=>card.evaluate(n=>n.style.getPropertyValue("--motion-x"))).not.toBe("");
 await card.locator(".showcase-link").focus();
 await expect(card.locator(".showcase-link")).toBeFocused();
 await page.emulateMedia({reducedMotion:"reduce"});
 await expect(card).not.toHaveAttribute("data-motion-pointer","");
 await card.locator(".showcase-link").press("Enter");
 await expect(page).toHaveURL(/\/projetos\/bevans\/?$/);
});
test("Theme remains usable with reduced motion",async({page})=>{
 await page.emulateMedia({reducedMotion:"reduce",colorScheme:"light"});await page.goto("/");
 const button=page.locator("header .theme-switch");
 await button.click();await expect(page.locator("html")).toHaveAttribute("data-theme","light");
 await button.click();await expect(page.locator("html")).toHaveAttribute("data-theme","dark");
 await expect(button).toBeFocused();
});
