import {test,expect} from "@playwright/test";
for(const en of [false,true])test("Engineering case layout and content "+(en?"EN":"PT"),async({page})=>{
 for(const slug of ["bevans","devproof","marketplace-de-servicos","rm-control","face-recognition","helpdesk-ti"]){
  await page.goto((en?"/en":"")+"/projetos/"+slug);
  await expect(page.locator(".case-product-preview img").first()).toBeVisible();
  await expect(page.locator(".case-diagram svg")).toBeHidden();
  await expect(page.locator(".product-opening .product-description")).not.toBeEmpty();await expect(page.locator(".product-opening .product-actions a[href*=github]")).toBeVisible();
  await expect(page.locator("#contribuicao h2")).not.toBeEmpty();
  await expect(page.locator("#detalhes .casebody").first().locator(":scope > section")).toHaveCount(3);
  await expect(page.locator(".decision-card")).toHaveCount(0);
  await expect(page.locator("#estado-atual h2")).toBeVisible();
  await expect(page.locator(".product-jump-nav a")).toHaveCount(4);
  const order=await page.locator(".experience-case").evaluate(n=>[...n.children].map(c=>c.id).filter(Boolean));
  expect(order.indexOf("contribuicao")).toBeLessThan(order.indexOf("problema"));expect(order.indexOf("problema")).toBeLessThan(order.indexOf("estado-atual"));expect(order.indexOf("estado-atual")).toBeLessThan(order.indexOf("detalhes"));
  await expect(page.locator("header .product-art-hero")).toHaveCount(1);
  for(const width of [375,768,1440]){
   await page.setViewportSize({width,height:900});
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
   const opening=await page.locator(".product-opening").boundingBox(),nav=await page.locator(".product-jump-nav").boundingBox();expect(nav.y-opening.y-opening.height).toBeGreaterThanOrEqual(16);
  }
  await expect(page.locator("#detalhes")).toHaveJSProperty("open",false);
  await expect(page.locator("#arquitetura .architecture-controls button")).toHaveCount(0);
  await page.locator("#detalhes > summary").click();
  await expect(page.locator(".case-diagram svg")).toBeVisible();expect((await page.locator(".case-reading-content").boundingBox()).width).toBeLessThanOrEqual(1020);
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
for(const en of [false,true])test("Product selector, gallery and source links "+(en?"EN":"PT"),async({page})=>{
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
 await page.locator("#detalhes > summary").click();await page.locator("#codigo h2").scrollIntoViewIfNeeded();
 await expect(page.locator("#codigo h2")).toBeInViewport();await expect(page.locator("#codigo .case-source-list a").first()).toBeVisible();
 await expect(page.locator("#codigo .case-source-list a").first()).toHaveAttribute("href",/^https?:\/\//);
});
test("Static catalog and case retain essential content without JavaScript",async({browser})=>{
 const context=await browser.newContext({javaScriptEnabled:false,viewport:{width:393,height:700}});
 try{const page=await context.newPage();await page.goto("/projetos");await expect(page.locator(".catalog-compact-projects .home-project-row")).toHaveCount(7);await expect(page.locator(".catalog-curated-more .catalog-card")).toHaveCount(2);await page.locator('.catalog-compact-projects .home-project-row[data-product="bevans"] h3 a').click();await expect(page.locator(".case-product-preview img").first()).toBeVisible();await expect(page.locator(".product-actions a[href*=github]")).toBeVisible();await page.locator("#detalhes > summary").click();await expect(page.locator("#codigo a").first()).toBeVisible();await expect(page.locator("#detalhes .case-diagram svg")).toBeVisible();await expect(page.locator("#telas noscript a").first()).toBeVisible();await expect(page.locator("#telas noscript a")).toHaveCount(12);}finally{await context.close();}
});

for(const en of [false,true])test("Current BeVans CI evidence and physical acceptance boundary "+(en?"EN":"PT"),async({page})=>{
 await page.goto((en?"/en":"")+"/projetos/bevans");const evidence=page.locator("#evidencias");await expect(evidence).toContainText(/1[.,]?615/);await expect(evidence).toBeHidden();await expect(evidence).toContainText("748");await expect(evidence).toContainText(en?"Physical acceptance and field GPS testing remain pending":"Homologação física e testes de GPS em campo permanecem pendentes");for(const id of ["48062353956","48108327727","48108794996","48108361796","46485416148","46485415741","46485415881"])await expect(page.locator('#codigo a[href$="/'+id+'"]')).toHaveCount(1);
});
