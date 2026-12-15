import {test,expect} from "@playwright/test";
import {settled} from "./studio-contract.mjs";
for(const en of [false,true]){
 test("Motion follows scrolling without changing the layout "+(en?"EN":"PT"),async({page})=>{
  await page.setViewportSize({width:390,height:844});await page.emulateMedia({reducedMotion:"no-preference"});await page.goto(en?"/en":"/");
  const name=page.locator(".studio-name-word>span").first();
  await expect(name).toHaveCSS("animation-name","studio-name-enter");await settled(page);
  const art=page.locator(".spread-phones .spread-art"),original=await art.boundingBox();
  await page.evaluate(()=>scrollTo(0,240));const moved=await art.boundingBox();expect(moved.width).toBeCloseTo(original.width,1);expect(moved.height).toBeCloseTo(original.height,1);
  const supported=await page.evaluate(()=>CSS.supports("animation-timeline:view()"));
  if(supported)await expect(page.locator(".spread-phones .spread-screen-0")).toHaveCSS("animation-name","studio-phone-left");
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  await page.emulateMedia({reducedMotion:"reduce"});await expect(name).toHaveCSS("animation-name","none");await expect(page.locator(".spread-phones .spread-screen-0")).toHaveCSS("animation-name","none");
 });
}
test("Pointer feedback is optional and keyboard navigation remains available",async({page})=>{
 await page.setViewportSize({width:1366,height:768});await page.emulateMedia({reducedMotion:"no-preference"});await page.goto("/");const link=page.locator(".studio-spread .spread-link").first();await link.scrollIntoViewIfNeeded();await link.hover();
 await expect(link.locator("span")).toHaveCSS("transform","matrix(1, 0, 0, 1, 3, -3)");await link.focus();await expect(link).toBeFocused();
 await page.emulateMedia({reducedMotion:"reduce"});await expect(link.locator("span")).toHaveCSS("transform","none");await link.press("Enter");await expect(page).toHaveURL(/\/projetos\/bevans\/?$/);
});
test("Theme remains usable with reduced motion",async({page})=>{
 await page.emulateMedia({reducedMotion:"reduce",colorScheme:"light"});await page.goto("/");const button=page.locator("header .theme-switch");await button.click();await expect(page.locator("html")).toHaveAttribute("data-theme","light");await button.click();await expect(page.locator("html")).toHaveAttribute("data-theme","dark");await expect(button).toBeFocused();
});
