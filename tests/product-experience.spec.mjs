import {test,expect} from "@playwright/test";
const slugs=["bevans","devproof","rm-control","marketplace-de-servicos","helpdesk-ti","face-recognition"];
for(const en of [false,true])for(const width of [1440,390])test("Product discovery and case narrative "+(en?"EN":"PT")+" "+width,async({page})=>{
 const prefix=en?"/en":"";await page.setViewportSize({width,height:width===390?844:900});await page.emulateMedia({reducedMotion:"reduce"});
 await page.goto(prefix||"/");await expect(page.locator(".experience-home h1")).toContainText("Miguel");await expect(page.locator(".experience-home h1")).toContainText("Petherson");await expect(page.locator("#sobre > div > p")).toHaveCount(2);await expect(page.locator(".hero-contact a[href^='mailto:']")).toBeVisible();await expect(page.locator("a[download]")).toBeVisible();
 await page.goto(prefix+"/projetos");await expect(page.locator(".showcase-card")).toHaveCount(6);await expect(page.locator("#ci-publico")).toHaveCount(0);await expect(page.locator(".secondary-discovery .case-filter")).toBeHidden();
 for(const slug of slugs){await page.locator('.showcase-card[data-product="'+slug+'"] a').click();await expect(page.locator(".experience-case")).toHaveAttribute("data-product",slug);await expect(page.locator(".product-opening h1")).toBeVisible();await expect(page.locator(".product-actions a[href*='github.com']")).toBeVisible();await expect(page.locator(".opening-role")).toBeVisible();await expect(page.locator("#detalhes")).not.toHaveAttribute("open","");
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  const buttons=page.locator(".walkthrough-controls button");if(await buttons.count()>1){await buttons.nth(1).click();await expect(buttons.nth(1)).toHaveAttribute("aria-pressed","true");}
  await page.locator("#detalhes>summary").click();await expect(page.locator("#evidencias")).toBeVisible();await expect(page.locator("#codigo .case-source-list a").first()).toBeVisible();
  await page.locator(".case-breadcrumb").click();await expect(page.locator(".showcase-card")).toHaveCount(6);
 }
});
