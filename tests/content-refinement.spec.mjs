import {test,expect} from "@playwright/test";
for(const en of [false,true]){
 const prefix=en?"/en":"";
 test("Career home is concise and featured projects are accessible from the first fold "+prefix,async({page})=>{
  await page.setViewportSize({width:1366,height:768});await page.goto(prefix||"/");
  await expect(page.locator("h1")).toHaveText("Miguel Petherson.");
  await expect(page.locator(".studio-opening .studio-opening-actions .button")).toHaveCount(2);
  await expect(page.locator("#projetos .home-project-row")).toHaveCount(7);
  expect(await page.locator("#projetos .home-project-row").evaluateAll(nodes=>nodes.map(n=>n.dataset.product))).toEqual(["bevans","foreword","guardsent","mercavilo","rm-control","devproof","face-recognition"]);
  await expect(page.locator("#projetos a[href$='/bevans/']")).toHaveCount(2);
  await expect(page.locator("#servicos,.github-card")).toHaveCount(0);
  const order=await page.locator(".experience-home > section").evaluateAll(nodes=>nodes.map(n=>n.id||"hero"));
  expect(order).toEqual(["hero","projetos","sobre","contato"]);
  await expect(page.locator("#contato a[href^='mailto:']")).toBeVisible();
  const projects=page.locator('.studio-opening a[href="#projetos"]');await expect(projects).toBeInViewport({ratio:1});await projects.focus();await page.keyboard.press("Enter");await expect(page).toHaveURL(/#projetos$/);await expect(page.locator("#projects-title")).toBeInViewport({ratio:1});await expect(page.locator("#projetos .home-project-row").first()).toBeInViewport();
  await page.setViewportSize({width:360,height:800});expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
 });
 test("Case narratives precede closed engineering details "+prefix,async({page})=>{
  for(const slug of ["bevans","marketplace-de-servicos","helpdesk-ti"]){
   await page.goto(prefix+"/projetos/"+slug);
   await expect(page.locator("#detalhes")).not.toHaveAttribute("open","");
   await expect(page.locator("#arquitetura")).not.toBeVisible();
   const order=await page.locator(".experience-case").evaluate(n=>[...n.children].map(c=>c.id).filter(Boolean));
   expect(order.indexOf("contribuicao")).toBeLessThan(order.indexOf("problema"));expect(order.indexOf("problema")).toBeLessThan(order.indexOf("estado-atual"));expect(order.indexOf("estado-atual")).toBeLessThan(order.indexOf("detalhes"));
   await expect(page.locator("#detalhes .casebody").first().locator(":scope > section")).toHaveCount(3);
   await expect(page.locator(".product-jump-nav a")).toHaveText(prefix?["Contribution","Product","Screens","Technical details"]:["Contribuição","Produto","Telas","Detalhes técnicos"]);
   expect(await page.locator(".product-jump-nav a").evaluateAll(links=>links.map(a=>a.getAttribute("href")))).toEqual(["#contribuicao","#problema","#telas","#detalhes"]);
   await expect(page.locator(".case header .project-share, .case header .case-print-button")).toHaveCount(0);
   await expect(page.locator(".case-actions .project-share")).toBeVisible();
   await expect(page.locator(".case-actions .case-print-button")).toBeVisible();
   await page.locator("#detalhes > summary").click();await expect(page.locator("#arquitetura")).toBeVisible();
   await page.locator("#detalhes > summary").click();await expect(page.locator("#arquitetura")).not.toBeVisible();
  }
  await page.goto(prefix+"/projetos/bevans#arquitetura");await expect(page.locator("#detalhes")).toHaveAttribute("open","");await expect(page.locator("#arquitetura")).toBeVisible();
 });
}

test("New screenshot assets are real and gallery dimensions are declared",async({page,request})=>{for(const [slug,count] of [["bevans",12],["marketplace-de-servicos",6]]){await page.goto("/projetos/"+slug);await expect(page.locator("#telas .case-thumb")).toHaveCount(count);const trigger=page.locator("#telas .gallery-trigger").first();await trigger.click();const image=page.locator(".gallery-dialog img");await expect(image).toBeVisible();await expect.poll(()=>image.evaluate(i=>i.complete&&i.naturalWidth>0)).toBe(true);await page.keyboard.press("Escape");}for(const name of ["bevans-login","bevans-motorista","bevans-notificacoes"]){const r=await request.get("/cases/"+name+".jpg");expect(r.status()).toBe(200);expect(r.headers()["content-type"]).toContain("image/jpeg");}for(const name of ["marketplace","marketplace-categoria","marketplace-catalogo","marketplace-perfil","marketplace-dashboard","marketplace-timeline"]){const r=await request.get("/cases/"+name+".webp");expect(r.status()).toBe(200);expect(r.headers()["content-type"]).toContain("image/webp");}});

test("DevProof and RM Control have bilingual cases, source links and honest scope",async({browser,request,baseURL})=>{for(const prefix of ["","/en"]){const context=await browser.newContext({baseURL});try{for(const [slug,name] of [["devproof","DevProof"],["rm-control","RM Control"]]){const page=await context.newPage();try{await page.addInitScript((locale)=>localStorage.setItem("portfolio:language",locale),prefix?"en":"pt-BR");await page.goto(prefix+"/projetos");await expect(page.locator('.catalog-compact-projects .home-project-row[data-product="'+slug+'"] h3 a')).toBeVisible();await page.goto(prefix+"/projetos/"+slug);await expect(page.getByRole("heading",{level:1,name,exact:true})).toBeVisible();await expect(page.locator("#evidencias")).toContainText("CI");await expect(page.locator("#codigo .case-source-list a").first()).toHaveAttribute("href",/^https:\/\/github\.com\/pethersonzada\/[^/?#]+\/?$/);}finally{await page.close();}}}finally{await context.close();}}const sitemap=await(await request.get("/sitemap.xml")).text();for(const slug of ["devproof","rm-control"]){expect(sitemap).toContain("/projetos/"+slug);expect(sitemap).toContain("/en/projetos/"+slug);}});



test("DevProof and RM Control render real demo captures in both languages",async({page,request})=>{for(const prefix of ["","/en"]){for(const [slug,count] of [["devproof",2],["rm-control",3]]){await page.goto(prefix+"/projetos/"+slug);await expect(page.locator("#telas .case-thumb")).toHaveCount(count);await page.locator("#telas .gallery-trigger").first().click();const img=page.locator(".gallery-dialog img");await expect(img).toBeVisible();await expect.poll(()=>img.evaluate(i=>i.complete&&i.naturalWidth>0)).toBe(true);await page.keyboard.press("Escape");}}for(const name of ["devproof-home","devproof-resume","rm-control-overview","rm-control-import","rm-control-tickets"]){const r=await request.get("/cases/"+name+".jpg");expect(r.status()).toBe(200);expect(r.headers()["content-type"]).toContain("image/jpeg");}});
