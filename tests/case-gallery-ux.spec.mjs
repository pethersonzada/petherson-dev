import {test,expect} from "@playwright/test";
for(const en of [false,true])test("Real screenshot thumbnails, keyboard and enlargement "+(en?"EN":"PT"),async({page})=>{
 await page.setViewportSize({width:393,height:800});await page.goto((en?"/en":"")+"/projetos/bevans");
 const gallery=page.locator("#telas"),thumbs=gallery.locator(".case-thumb"),main=gallery.locator(".case-preview-stage>img");
 await expect(thumbs).toHaveCount(12);await expect(gallery.locator("select")).toHaveCount(0);
 const initial=await main.getAttribute("src");
 await thumbs.nth(2).click();await expect(thumbs.nth(2)).toHaveAttribute("aria-pressed","true");await expect(main).not.toHaveAttribute("src",initial);
 await thumbs.nth(2).focus();await page.keyboard.press("ArrowRight");await expect(thumbs.nth(3)).toBeFocused();await expect(thumbs.nth(3)).toHaveAttribute("aria-pressed","true");
 await page.keyboard.press("End");await expect(thumbs.last()).toHaveAttribute("aria-pressed","true");
 await expect.poll(()=>gallery.locator(".case-thumb-rail").evaluate(el=>el.scrollLeft)).toBeGreaterThan(0);
 await gallery.locator(".case-caption summary").click();await expect(gallery.locator(".case-caption p")).toBeVisible();
 const zoom=gallery.locator(".case-zoom-trigger");await zoom.click();const dialog=page.locator(".gallery-dialog");await expect(dialog).toBeVisible();await expect(dialog.getByRole("status")).toContainText(en?"12 of 12":"12 de 12");await page.keyboard.press("ArrowLeft");await expect(dialog.getByRole("status")).toContainText(en?"11 of 12":"11 de 12");await page.keyboard.press("Escape");await expect(zoom).toBeFocused();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(393);
});
test("All screenshot categories remain discoverable and desktop switches interfaces",async({page})=>{
 await page.goto("/projetos/face-recognition");const gallery=page.locator("#telas");
 await gallery.getByRole("button",{name:"Desktop",exact:true}).click();await expect(gallery.getByRole("button",{name:"Desktop",exact:true})).toHaveAttribute("aria-pressed","true");await expect(gallery.locator(".case-preview-stage>img")).toHaveAttribute("src",/face-recognition-desktop/);
});
