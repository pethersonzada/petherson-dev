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

for(const en of [false,true])test("Header gallery uses its real height on cold navigation "+(en?"EN":"PT"),async({page,browserName})=>{
 test.skip(browserName!=="chromium","The deferred paint policy is Chromium-specific");
 await page.setViewportSize({width:412,height:823});
 await page.addInitScript(()=>{window.__galleryLayoutShifts=[];new PerformanceObserver(list=>{for(const entry of list.getEntries())if(!entry.hadRecentInput)window.__galleryLayoutShifts.push(entry.value);}).observe({type:"layout-shift",buffered:true});});
 for(const slug of ["devproof","rm-control","helpdesk-ti"]){
  await page.goto((en?"/en":"")+"/projetos/"+slug);
  await expect(page.locator("html")).toHaveAttribute("data-defer-paint","true");
  const gallery=page.locator("#telas");
  await expect(gallery).toHaveCSS("content-visibility","visible");
  await expect(gallery).toHaveCSS("contain-intrinsic-size","none");
  await expect(page.locator("#detalhes")).not.toHaveAttribute("open","");
  if(slug==="helpdesk-ti"){const lab=page.locator(".product-interactive details");await expect(lab).toHaveCSS("content-visibility","visible");await expect(lab).toHaveCSS("contain-intrinsic-size","none");await expect(lab).toHaveJSProperty("open",false);}
  await gallery.scrollIntoViewIfNeeded();
  await page.evaluate(()=>document.fonts.ready);
  const stage=gallery.locator(".case-preview-stage"),before=await stage.boundingBox();await gallery.locator(".case-preview-stage>img").evaluate(img=>img.decode());const after=await stage.boundingBox();expect(after.width).toBe(before.width);expect(after.height).toBe(before.height);await gallery.locator(".case-thumb").first().scrollIntoViewIfNeeded();
  await expect.poll(()=>gallery.locator(".case-thumb img").first().evaluate(img=>img.complete&&img.naturalWidth>0&&!img.currentSrc.startsWith("data:"))).toBe(true);
  await page.waitForTimeout(500);
  expect(await page.evaluate(()=>window.__galleryLayoutShifts.reduce((sum,value)=>sum+value,0)),slug).toBe(0);
 }
});
