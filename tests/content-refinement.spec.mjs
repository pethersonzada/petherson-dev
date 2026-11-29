import {test,expect} from "@playwright/test";
for(const en of [false,true]){
 const prefix=en?"/en":"";
 test("Career home is concise and flagship begins above desktop fold "+prefix,async({page})=>{
  await page.setViewportSize({width:1366,height:768});await page.goto(prefix||"/");
  await expect(page.locator("h1")).toContainText(en?"Junior full-stack developer":"Desenvolvedor Full Stack Júnior");
  await expect(page.locator(".career-hero .actions .button")).toHaveCount(2);
  await expect(page.locator("#projetos .project")).toHaveCount(5);
  await expect(page.locator("#projetos a[href$='/bevans']")).toHaveCount(0);
  await expect(page.locator("#servicos,.github-card")).toHaveCount(0);
  const order=await page.locator("main > section, main > div[lang=en] > section").evaluateAll(nodes=>nodes.map(n=>n.id||"hero"));
  expect(order).toEqual(["hero","bevans","projetos","sobre","contato"]);
  expect(await page.locator("#flagship-title").evaluate(n=>n.getBoundingClientRect().top)).toBeLessThan(768);
  await page.setViewportSize({width:360,height:800});expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
 });
 test("Case narratives precede closed engineering details "+prefix,async({page})=>{
  for(const slug of ["bevans","marketplace-de-servicos","helpdesk-ti"]){
   await page.goto(prefix+"/projetos/"+slug);
   await expect(page.locator("#detalhes")).not.toHaveAttribute("open","");
   await expect(page.locator("#arquitetura")).not.toBeVisible();
   const ids=await page.locator(".casebody > section").evaluateAll(nodes=>nodes.map(n=>n.id));
   expect(ids).toEqual(["problema","contribuicao","evidencias","decisao-1","decisao-2"]);
   await page.locator("#detalhes > summary").click();await expect(page.locator("#arquitetura")).toBeVisible();
   await page.locator("#detalhes > summary").click();await expect(page.locator("#arquitetura")).not.toBeVisible();
  }
  await page.goto(prefix+"/projetos/bevans#arquitetura");await expect(page.locator("#detalhes")).toHaveAttribute("open","");await expect(page.locator("#arquitetura")).toBeVisible();
 });
}

test("New screenshot assets are real and gallery dimensions are declared",async({page,request})=>{for(const [slug,count] of [["bevans",6],["marketplace-de-servicos",6]]){await page.goto("/projetos/"+slug);await expect(page.locator("#telas .gallery-trigger")).toHaveCount(count);const trigger=page.locator("#telas .gallery-trigger").first();await trigger.click();const image=page.locator(".gallery-dialog img");await expect(image).toBeVisible();await expect.poll(()=>image.evaluate(i=>i.complete&&i.naturalWidth>0)).toBe(true);await page.keyboard.press("Escape");}for(const name of ["bevans-login","bevans-motorista","bevans-notificacoes"]){const r=await request.get("/cases/"+name+".jpg");expect(r.status()).toBe(200);expect(r.headers()["content-type"]).toContain("image/jpeg");}for(const name of ["marketplace","marketplace-categoria","marketplace-catalogo","marketplace-perfil","marketplace-dashboard","marketplace-timeline"]){const r=await request.get("/cases/"+name+".webp");expect(r.status()).toBe(200);expect(r.headers()["content-type"]).toContain("image/webp");}});

test("DevProof and RM Control have bilingual cases, source links and honest scope",async({browser,request,baseURL})=>{for(const prefix of ["","/en"]){const context=await browser.newContext({baseURL});try{for(const [slug,name] of [["devproof","DevProof"],["rm-control","RM Control"]]){const page=await context.newPage();try{await page.goto(prefix||"/");await expect(page.locator("#projetos").getByRole("heading",{name,exact:true})).toBeVisible();await page.goto(prefix+"/projetos/"+slug);await expect(page.getByRole("heading",{level:1,name,exact:true})).toBeVisible();await expect(page.locator("#evidencias")).toContainText("CI");await expect(page.locator("#codigo a").first()).toHaveAttribute("href",/github\.com\/pethersonzada\//);}finally{await page.close();}}}finally{await context.close();}}const sitemap=await(await request.get("/sitemap.xml")).text();for(const slug of ["devproof","rm-control"]){expect(sitemap).toContain("/projetos/"+slug);expect(sitemap).toContain("/en/projetos/"+slug);}});

test("Face Capture case is available in both languages without biometric capture",async({page,request})=>{for(const prefix of ["","/en"]){await page.goto(prefix||"/");await expect(page.locator("#projetos").getByRole("heading",{name:"Face Capture",exact:true})).toBeVisible();await page.goto(prefix+"/projetos/face-capture");await expect(page.getByRole("heading",{level:1,name:"Face Capture"})).toBeVisible();await expect(page.locator("#decisoes")).toContainText("LBPH");await expect(page.locator("#evidencias")).toContainText(prefix?"No automated test suite":"Não há suíte automatizada");await expect(page.locator("#codigo a").first()).toHaveAttribute("href","https://github.com/pethersonzada/face-capture");await expect(page.locator("video")).toHaveCount(0);}expect(await(await request.get("/sitemap.xml")).text()).toContain("/en/projetos/face-capture");});

test("DevProof and RM Control render real demo captures in both languages",async({page,request})=>{for(const prefix of ["","/en"]){for(const [slug,count] of [["devproof",2],["rm-control",3]]){await page.goto(prefix+"/projetos/"+slug);await expect(page.locator("#telas .gallery-trigger")).toHaveCount(count);await page.locator("#telas .gallery-trigger").first().click();const img=page.locator(".gallery-dialog img");await expect(img).toBeVisible();await expect.poll(()=>img.evaluate(i=>i.complete&&i.naturalWidth>0)).toBe(true);await page.keyboard.press("Escape");}}for(const name of ["devproof-home","devproof-resume","rm-control-overview","rm-control-import","rm-control-tickets"]){const r=await request.get("/cases/"+name+".jpg");expect(r.status()).toBe(200);expect(r.headers()["content-type"]).toContain("image/jpeg");}});
