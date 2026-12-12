import {test,expect} from "@playwright/test";
for(const en of [false,true]){
 const prefix=en?"/en":"";
 test("Career home is concise and flagship begins above desktop fold "+prefix,async({page})=>{
  await page.setViewportSize({width:1366,height:768});await page.goto(prefix||"/");
  await expect(page.locator("h1")).toHaveText("Miguel Petherson");
  await expect(page.locator(".career-hero .actions .button")).toHaveCount(2);
  await expect(page.locator("#projetos .project")).toHaveCount(3);
  await expect(page.locator("#projetos .project h3")).toHaveText(["BeVans","DevProof",en?"Service Marketplace":"Marketplace de Serviços"]);
  await expect(page.locator("#projetos a[href$='/bevans']")).toHaveCount(1);
  await expect(page.locator("#servicos,.github-card")).toHaveCount(0);
  const order=await page.locator("main > section, main > div[lang=en] > section").evaluateAll(nodes=>nodes.map(n=>n.id||"hero"));
  expect(order).toEqual(["hero","projetos","sobre"]);
  await expect(page.locator(".career-hero #contato a[href^='mailto:']")).toBeInViewport({ratio:1});
  expect(await page.locator("#flagship-title").evaluate(n=>n.getBoundingClientRect().top)).toBeLessThan(768);
  await page.setViewportSize({width:360,height:800});expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
 });
 test("Case narratives precede closed engineering details "+prefix,async({page})=>{
  for(const slug of ["bevans","marketplace-de-servicos","helpdesk-ti"]){
   await page.goto(prefix+"/projetos/"+slug);
   await expect(page.locator("#detalhes")).not.toHaveAttribute("open","");
   await expect(page.locator("#arquitetura")).not.toBeVisible();
   const ids=await page.locator("#decisoes > section").evaluateAll(nodes=>nodes.map(n=>n.id));
   expect(ids).toEqual(["problema","contribuicao","evidencias"]);
   await expect(page.locator("#detalhes .casebody > section")).toHaveCount(2);
   await expect(page.locator(".case-navigation a")).toHaveText(prefix?["Screenshots","Problem","My contribution","Verification","Current state","Source"]:["Telas","Problema","Minha contribuição","Verificação","Estado atual","Código"]);
   expect(await page.locator(".case-navigation a").evaluateAll(links=>links.map(a=>a.getAttribute("href")))).toEqual(["#telas","#problema","#contribuicao","#evidencias","#estado-atual","#codigo"]);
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

test("DevProof and RM Control have bilingual cases, source links and honest scope",async({browser,request,baseURL})=>{for(const prefix of ["","/en"]){const context=await browser.newContext({baseURL});try{for(const [slug,name] of [["devproof","DevProof"],["rm-control","RM Control"]]){const page=await context.newPage();try{await page.addInitScript((locale)=>localStorage.setItem("portfolio:language",locale),prefix?"en":"pt-BR");await page.goto(prefix+"/projetos");await expect(page.locator(".case-filter").getByRole("heading",{name,exact:true})).toBeVisible();await page.goto(prefix+"/projetos/"+slug);await expect(page.getByRole("heading",{level:1,name,exact:true})).toBeVisible();await expect(page.locator("#evidencias")).toContainText("CI");await expect(page.locator("#codigo .case-source-list a").first()).toHaveAttribute("href",/^https:\/\/github\.com\/pethersonzada\/[^/?#]+\/?$/);}finally{await page.close();}}}finally{await context.close();}}const sitemap=await(await request.get("/sitemap.xml")).text();for(const slug of ["devproof","rm-control"]){expect(sitemap).toContain("/projetos/"+slug);expect(sitemap).toContain("/en/projetos/"+slug);}});



test("DevProof and RM Control render real demo captures in both languages",async({page,request})=>{for(const prefix of ["","/en"]){for(const [slug,count] of [["devproof",2],["rm-control",3]]){await page.goto(prefix+"/projetos/"+slug);await expect(page.locator("#telas .case-thumb")).toHaveCount(count);await page.locator("#telas .gallery-trigger").first().click();const img=page.locator(".gallery-dialog img");await expect(img).toBeVisible();await expect.poll(()=>img.evaluate(i=>i.complete&&i.naturalWidth>0)).toBe(true);await page.keyboard.press("Escape");}}for(const name of ["devproof-home","devproof-resume","rm-control-overview","rm-control-import","rm-control-tickets"]){const r=await request.get("/cases/"+name+".jpg");expect(r.status()).toBe(200);expect(r.headers()["content-type"]).toContain("image/jpeg");}});
