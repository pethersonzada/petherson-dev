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

for(const en of [false,true])for(const scheme of ["light","dark"])for(const width of [1440,390])test("Finishing: typography, palette, disclosure "+(en?"EN":"PT")+" "+scheme+" "+width,async({page})=>{
 await page.setViewportSize({width,height:width===390?844:900});await page.emulateMedia({colorScheme:scheme,reducedMotion:"no-preference"});
 await page.goto(en?"/en":"/");await page.evaluate(()=>document.fonts.ready);
 const heading=page.locator(".home-intro h1"),name=heading.locator(":scope > span").first();
 await expect.poll(()=>name.evaluate(n=>getComputedStyle(n).clipPath)).toBe("none");
 const style=await heading.evaluate(n=>({font:getComputedStyle(n).fontFamily,weight:getComputedStyle(n).fontWeight,size:parseFloat(getComputedStyle(n).fontSize),line:parseFloat(getComputedStyle(n).lineHeight),overflow:getComputedStyle(n).overflow}));
 expect(style.font.startsWith("system-ui")).toBe(true);expect(style.weight).toBe("780");expect(style.size).toBeGreaterThan(width===390?50:145);expect(style.line/style.size).toBeGreaterThanOrEqual(1.09);expect(style.overflow).toBe("visible");
 await expect(page.locator("body")).toHaveCSS("background-color",scheme==="light"?"rgb(251, 249, 245)":"rgb(18, 17, 16)");
 expect(await page.locator("body").evaluate(n=>getComputedStyle(n).fontFamily)).toMatch(/Geist/i);
 await expect(page.locator("header dialog,header input[type=search],header [aria-keyshortcuts]")).toHaveCount(0);
 const toggle=page.locator(".mobile-menu-toggle"),nav=page.locator("#main-navigation");
 if(width===390){await expect(nav).toBeHidden();await toggle.click();await expect(nav).toBeVisible();await expect(nav.locator("a")).toHaveCount(4);await page.keyboard.press("Escape");await expect(nav).toBeHidden();await expect(toggle).toBeFocused();}
 else{await expect(nav).toBeVisible();await expect(toggle).toBeHidden();}
 await page.goto((en?"/en":"")+"/projetos/bevans");const details=page.locator("#detalhes");await expect(details).toHaveCSS("border-top-width","0px");await expect(details).toHaveCSS("border-left-width","0px");await expect(details).toHaveCSS("border-top-left-radius","0px");
 const title=await page.locator(".product-opening h1").evaluate(n=>parseFloat(getComputedStyle(n).fontSize));expect(title).toBeGreaterThanOrEqual(36);expect(title).toBeLessThanOrEqual(56);
});
