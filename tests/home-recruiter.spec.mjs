import {test,expect} from "@playwright/test";
for(const en of [false,true])for(const width of [360,393])test("Compact mobile recruitment journey "+(en?"EN":"PT")+" "+width,async({page})=>{
 await page.setViewportSize({width,height:844});
 await page.goto(en?"/en":"/");
 const hero=page.locator(".career-hero"),header=page.locator("header.bar"),projects=page.locator("#projetos"),menu=header.locator(".quick-trigger");
 await expect(header.locator("nav")).toBeHidden();await expect(header.locator(".language-switch")).toBeHidden();await expect(header.locator(".theme-switch")).toBeHidden();
 const brand=await header.locator(".brand").boundingBox(),trigger=await menu.boundingBox();expect(Math.abs(brand.y+brand.height/2-trigger.y-trigger.height/2)).toBeLessThanOrEqual(2);expect(trigger.height).toBeGreaterThanOrEqual(44);
 for(const selector of [".actions",".route-profile-links"]){const group=hero.locator(selector);const bounds=await group.boundingBox(),first=await group.locator("a").first().boundingBox();expect(Math.abs(first.x-bounds.x)).toBeLessThanOrEqual(2);}
 await expect(hero.locator(".actions a")).toHaveCount(2);await expect(hero.locator("a[download]")).toHaveCount(1);
 await expect(hero.locator(".route-profile-links a")).toHaveText(["GitHub","LinkedIn"]);await expect(hero.locator("a[href^='mailto:']")).toBeInViewport({ratio:1});
 await expect(hero.locator(".copy-email-button")).toBeInViewport({ratio:1});
 const proof=hero.locator(".hero-ci-line a");
 await expect(proof).toHaveText(en?"BeVans · the app and API navigation contract passed CI":"BeVans · contrato de navegação entre app e API aprovado no CI");
 await expect(proof).toHaveAttribute("href","https://github.com/pethersonzada/bevans-backend/actions/runs/48108361796");
 await expect(projects.locator("h2")).toHaveText(en?"Projects":"Projetos");await expect(projects.locator("article")).toHaveCount(3);
 await expect(projects.locator("#bevans .project-status-line")).toHaveText(en?"Pilot in validation":"Piloto em validação");
 for(const card of await projects.locator("article").all()){await expect(card.locator("a")).toHaveCount(1);await expect(card.locator(".project-links a")).toHaveText(en?"View project":"Ver projeto");expect(await card.locator(".project-tags li").count()).toBeLessThanOrEqual(3);await expect(card.locator("figcaption")).toHaveCount(0);}
 await expect(projects.locator(".route-catalog-end a")).toHaveCount(1);
 await expect(page.locator("main a[href^='mailto:']")).toHaveCount(1);await expect(page.locator(".copy-email-button")).toHaveCount(1);await expect(page.locator("p.home-skills")).toHaveCount(1);expect((await page.locator(".home-skills").innerText()).split(" · ")).toHaveLength(10);await expect(page.locator("#trajetoria li")).toHaveCount(4);await expect(page.locator("footer a")).toHaveText("GitHub");await expect(page.locator("footer")).toBeVisible();await page.locator("footer").scrollIntoViewIfNeeded();await expect(page.locator("footer")).toBeInViewport();
 await expect(page.locator(".route-progress,.route-channel,.route-van")).toHaveCount(0);
 await menu.click();const dialog=page.locator(".quick-dialog");await expect(dialog).toBeVisible();
 await expect(dialog.locator(".quick-menu-links a")).toHaveCount(4);await expect(dialog.locator(".language-switch a")).toHaveCount(2);await expect(dialog.locator(".theme-switch")).toBeVisible();
 await page.keyboard.press("Escape");await expect(dialog).toHaveCount(0);await expect(menu).toBeFocused();
 await hero.locator('a[href="#projetos"]').click();await expect(page).toHaveURL(/#projetos$/);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
});
