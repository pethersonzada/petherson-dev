import {test,expect} from "@playwright/test";
import {heroContract,projectContract} from "./studio-contract.mjs";
for(const en of [false,true])for(const width of [360,393])test("Compact mobile recruitment journey "+(en?"EN":"PT")+" "+width,async({page})=>{
 await page.setViewportSize({width,height:844});await page.emulateMedia({reducedMotion:"reduce"});await page.goto(en?"/en":"/");
 const hero=page.locator(".studio-opening"),header=page.locator("header.bar"),menu=header.locator(".mobile-menu-toggle");
 await expect(header.locator("nav")).toBeHidden();await expect(header.locator(".language-switch")).toBeHidden();await expect(header.locator(".theme-switch")).toBeHidden();
 const brand=await header.locator(".brand").boundingBox(),trigger=await menu.boundingBox();expect(Math.abs(brand.y+brand.height/2-trigger.y-trigger.height/2)).toBeLessThanOrEqual(2);expect(trigger.height).toBeGreaterThanOrEqual(44);
 await heroContract(page);await projectContract(page);
 await expect(hero.locator("a[download]")).toHaveCount(1);await expect(hero.locator(".studio-hero-social a")).toHaveText(["GitHub ↗","LinkedIn ↗"]);
 await expect(page.locator("#projects-title")).toHaveText(en?"Selected projects":"Projetos em destaque");await expect(page.locator(".studio-work-heading > a")).toHaveCount(1);
 await expect(page.locator("main a[href^='mailto:']")).toHaveCount(1);await expect(page.locator(".copy-email-button")).toHaveCount(1);
 await expect(page.locator("#sobre > div > p")).toHaveCount(2);await expect(page.locator("#trajetoria li")).toHaveCount(4);
 await expect(page.locator("footer a")).toHaveText("GitHub");await page.locator("footer").scrollIntoViewIfNeeded();await expect(page.locator("footer")).toBeInViewport();
 await menu.click();const nav=page.locator("#main-navigation"),controls=page.locator("#header-preferences");await expect(nav).toBeVisible();await expect(nav.locator("a")).toHaveCount(4);await expect(controls.locator(".language-switch a")).toHaveCount(2);await expect(controls.locator(".theme-switch")).toBeVisible();await page.keyboard.press("Escape");await expect(nav).toBeHidden();await expect(menu).toBeFocused();
 await hero.locator('a[href="#projetos"]').click();await expect(page).toHaveURL(/#projetos$/);expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
});
