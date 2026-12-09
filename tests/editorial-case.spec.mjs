import {test,expect} from "@playwright/test";
for(const en of [false,true])test("Engineering case layout and content "+(en?"EN":"PT"),async({page})=>{
 for(const slug of ["bevans","devproof","marketplace-de-servicos","rm-control","face-recognition","helpdesk-ti"]){
  await page.goto((en?"/en":"")+"/projetos/"+slug);
  await expect(page.locator(".case-product-preview img").first()).toBeVisible();
  await expect(page.locator(".case-diagram svg")).toBeHidden();
  await expect(page.locator(".case-metadata dt")).toHaveText(en?["Core stack"]:["Tecnologias essenciais"]);
  await expect(page.locator("#contribuicao .editorial-role")).not.toBeEmpty();
  await expect(page.locator("#detalhes .casebody > section")).toHaveCount(2);
  await expect(page.locator(".decision-card")).toHaveCount(0);
  await expect(page.locator("#estado-atual .case-status")).toBeVisible();
  await expect(page.locator(".case-navigation a")).toHaveCount(6);
  const order=await page.locator(".case-reading-content").evaluate(n=>[...n.children].map(c=>c.id).filter(Boolean));
  expect(order).toEqual(["decisoes","estado-atual","codigo","detalhes"]);
  await expect(page.locator("header #telas")).toHaveCount(1);
  for(const width of [375,768,1440]){
   await page.setViewportSize({width,height:900});
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
   const content=await page.locator(".case-reading-content").boundingBox(),nav=await page.locator(".case-sidebar").boundingBox();
   expect(content.y-nav.y-nav.height).toBeGreaterThanOrEqual(16);
   expect(content.width).toBeLessThanOrEqual(860);
  }
  await expect(page.locator("#detalhes")).toHaveJSProperty("open",false);
  await expect(page.locator("#arquitetura .architecture-controls button")).toHaveCount(0);
  await page.locator("#detalhes > summary").click();
  await expect(page.locator(".case-diagram svg")).toBeVisible();
  await expect(page.locator(".editorial-technical-meta dt")).toHaveText(en?["Architecture","Verification / tests","Full technology stack"]:["Arquitetura","Verificação / testes","Tecnologias completas"]);
  await expect(page.locator(".editorial-technical-meta dd").last()).not.toBeEmpty();
  await expect(page.locator("#arquitetura .architecture-controls button").first()).toBeVisible();
  if(["devproof","rm-control"].includes(slug)){
   const second=page.locator("#arquitetura .architecture-controls button").nth(1);
   await second.focus();await page.keyboard.press("Enter");await expect(second).toHaveAttribute("aria-pressed","true");
   await page.goto((en?"/en":"")+"/projetos/"+slug+"#arquitetura");await page.reload();
   await expect(page.locator("#detalhes")).toHaveJSProperty("open",true);
   await expect(page.locator("#arquitetura .architecture-controls button").first()).toBeVisible();
  }
 }
});
for(const en of [false,true])test("Product selector, gallery and next case "+(en?"EN":"PT"),async({page})=>{
 const prefix=en?"/en":"";
 await page.setViewportSize({width:393,height:700});await page.goto(prefix+"/projetos/face-recognition");
 const preview=page.locator(".case-product-preview"),first=preview.locator("img").first();
 const src=await first.getAttribute("src");
 await preview.getByRole("button",{name:"Desktop",exact:true}).click();
 await expect(preview.getByRole("button",{name:"Desktop",exact:true})).toHaveAttribute("aria-pressed","true");
 await expect(first).not.toHaveAttribute("src",src);
 await preview.getByRole("button",{name:"Web",exact:true}).click();await expect(first).toHaveAttribute("src",src);
 const trigger=page.locator("#telas .gallery-trigger").first();await trigger.click();
 const dialog=page.locator(".gallery-dialog");await expect(dialog).toBeVisible();
 await page.keyboard.press("ArrowRight");await expect(dialog.getByRole("status")).toContainText(en?"2 of 3":"2 de 3");
 await page.keyboard.press("Escape");await expect(trigger).toBeFocused();
 await page.locator("#codigo").scrollIntoViewIfNeeded();
 await expect.poll(()=>page.locator(".case-reading-progress span").evaluate(n=>new DOMMatrixReadOnly(getComputedStyle(n).transform).a)).toBeGreaterThan(0);
 await expect(page.locator(".next-project-feature")).toHaveAttribute("href",prefix+"/projetos/bevans");
});
test("Static catalog and case retain essential content without JavaScript",async({browser})=>{
 const context=await browser.newContext({javaScriptEnabled:false,viewport:{width:393,height:700}});
 try{const page=await context.newPage();await page.goto("/projetos");await expect(page.locator(".editorial-catalog-card")).toHaveCount(6);await page.locator(".secondary-projects summary").click();await expect(page.locator(".catalog-card")).toHaveCount(7);await page.locator(".editorial-catalog-card a").first().click();await expect(page.locator(".case-product-preview img").first()).toBeVisible();await expect(page.locator("#codigo a").first()).toBeVisible();await page.locator("#detalhes > summary").click();await expect(page.locator("#detalhes .case-diagram svg")).toBeVisible();await expect(page.locator("#telas noscript a").first()).toBeVisible();await expect(page.locator("#telas noscript a")).toHaveCount(12);}finally{await context.close();}
});

for(const en of [false,true])test("Current BeVans CI evidence and physical acceptance boundary "+(en?"EN":"PT"),async({page})=>{
 await page.goto((en?"/en":"")+"/projetos/bevans");const evidence=page.locator("#evidencias");await expect(evidence.locator(".editorial-result strong")).toHaveText(en?"1,615":"1.615");await expect(evidence).toContainText("748");await expect(evidence).toContainText(en?"Physical acceptance and field GPS testing remain pending":"Homologação física e testes de GPS em campo permanecem pendentes");for(const id of ["48062353956","48108327727","48108794996","48108361796","46485416148","46485415741","46485415881"])await expect(page.locator('#codigo a[href$="/'+id+'"]')).toHaveCount(1);
});
