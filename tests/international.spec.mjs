import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("Language switch preserves the corresponding route and preference",async({page})=>{
 await page.goto("/projetos/bevans");
 await page.getByRole("link",{name:"EN English",exact:true}).click();
 await expect(page).toHaveURL(/\/en\/projetos\/bevans$/);
 await expect(page.locator("html")).toHaveAttribute("lang","en");
 await expect(page.locator("#detalhes")).not.toHaveAttribute("open","");
 await page.locator("#detalhes > summary").click();
 await expect(page.getByRole("heading",{name:"Interactive architecture"})).toBeVisible();
 // Next streams metadata during client navigation; verify the final unique tag.
 const alternate=page.locator('link[hreflang="pt-BR"]');
 await expect.poll(()=>alternate.evaluateAll(nodes=>nodes.map(node=>node.getAttribute("href")))).toEqual(["https://petherson.dev/projetos/bevans"]);
 expect(await page.evaluate(()=>localStorage.getItem("portfolio:language"))).toBe("en");
 await page.reload();
 await expect(page.locator("html")).toHaveAttribute("lang","en");
 await page.getByRole("link",{name:"PT Português",exact:true}).click();
 await expect(page).toHaveURL(/\/projetos\/bevans$/);
 await expect(page.locator("html")).toHaveAttribute("lang","pt-BR");
 expect(await page.evaluate(()=>localStorage.getItem("portfolio:language"))).toBe("pt-BR");
});
for(const prefix of ["","/en"]) {
 for(const slug of ["bevans","helpdesk-ti","marketplace-de-servicos"]){
 test("Mobile architecture and gallery "+prefix+"/"+slug,async({page})=>{
  await page.emulateMedia({reducedMotion:"reduce"});
  await page.goto(prefix+"/projetos/"+slug);
  await page.locator("#detalhes > summary").click();
  for(const width of [360,375,390,430]){
   await page.setViewportSize({width,height:800});
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
   const nodes=page.locator(".architecture-controls button");
   await nodes.last().click();
   await expect(nodes.last()).toHaveAttribute("aria-pressed","true");
   await expect(page.locator("#arquitetura .architecture-detail h3")).toBeVisible();
   const trigger=page.locator(".gallery-trigger").first();
   await trigger.click();
   const dialog=page.getByRole("dialog");
   await expect(dialog).toBeVisible();
   expect(await dialog.evaluate(d=>d.scrollWidth<=d.clientWidth+1)).toBe(true);
   await page.keyboard.press("Escape");
   await expect(dialog).not.toBeVisible();
   await expect(trigger).toBeFocused();
  }
 });
 }
 test("Home, navigation and accessibility "+prefix,async({page})=>{
  await page.setViewportSize({width:360,height:800});
  await page.goto(prefix||"/");
  await expect(page.locator("h1")).toHaveCount(1);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
  await page.locator(".mobile-menu-toggle").click();
  await page.locator("#main-navigation").getByRole("link",{name:prefix?"Projects":"Projetos",exact:true}).click();
  await expect(page).toHaveURL(/#projetos$/);await expect(page.locator("#projects-title")).toBeInViewport();
  // Audit in a fresh document after the functional navigation. Firefox has
  // crashed when changing documents immediately after Axe instrumentation.
  await page.goto(prefix||"/");
  await page.evaluate(()=>document.fonts.ready);
  await page.locator(".studio-opening").evaluate(async el=>{await Promise.allSettled(el.getAnimations({subtree:true}).map(a=>a.finished));});
  const result=await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa"]).analyze();
  expect(result.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))}))).toEqual([]);
 });
}
test("English metadata, sitemap and Resume",async({page,request})=>{
 await page.goto("/en/curriculo");
 await expect(page.locator("html")).toHaveAttribute("lang","en");
 await expect(page.getByRole("button",{name:"Print or save as PDF"})).toBeVisible();
 await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href","https://petherson.dev/en/curriculo");
 const xml=await (await request.get("/sitemap.xml")).text();
 expect(xml).toContain("https://petherson.dev/en/projetos/bevans");
});

test("English pages consistently use Resume and translated labels",async({page})=>{
 for(const route of ["/en","/en/projetos","/en/curriculo","/en/projetos/bevans","/en/projetos/helpdesk-ti","/en/projetos/marketplace-de-servicos","/en/projetos/devproof","/en/projetos/rm-control","/en/projetos/face-recognition"]){
  await page.goto(route);
  await expect(page.locator("html")).toHaveAttribute("lang","en");
  await expect(page.getByRole("navigation",{name:"Main navigation"}).getByRole("link",{name:"Resume",exact:true})).toBeVisible();
  expect(await page.locator("body").innerText()).not.toMatch(/r[éÉ]sum[éÉ]|\b(?:Currículo|Projetos selecionados|Fale comigo|Copiar e-mail|Telas do projeto|Próxima|Limpar filtros)\b/i);
  expect(await page.title()).not.toMatch(/r[éÉ]sum[éÉ]/i);
 }
});

test("PT/EN share each route, evidence link and contact function",async({page})=>{
 const pages=["/","/projetos","/curriculo",...["bevans","devproof","face-recognition","helpdesk-ti","marketplace-de-servicos","rm-control"].map(slug=>"/projetos/"+slug)];
 for(const path of pages){
  let ptCase;
  for(const en of [false,true]){
   const prefix=en?"/en":"";
   const route=path==="/"?(prefix||"/"):prefix+path;
   expect((await page.goto(route)).ok()).toBe(true);
   await expect(page.locator("html")).toHaveAttribute("lang",en?"en":"pt-BR");
   await expect(page.locator("h1")).toHaveCount(1);
   await expect(page.locator("#contato a[href^='mailto:']")).toHaveCount(1);
   // Next serializes the origin root with or without a final slash. Compare absolute URLs.
   for(const [selector,target] of [
    ['link[rel="canonical"]',route],
    ['link[hreflang="pt-BR"]',path],
    ['link[hreflang="en"]',path==="/" ? "/en" : "/en"+path],
   ]){
    const tag=page.locator(selector);
    await expect(tag).toHaveCount(1);
    await expect.poll(async()=>new URL(await tag.getAttribute("href")).href).toBe(new URL(target,"https://petherson.dev").href);
   }
   if(path.startsWith("/projetos/")){
    const records=page.locator("#codigo a");
    const links=await records.evaluateAll(nodes=>nodes.map(a=>a.getAttribute("href")).sort());
    expect(links.length).toBeGreaterThan(0);
    expect(await records.evaluateAll(nodes=>nodes.every(a=>a.textContent.trim().length>0))).toBe(true);
    const navigation=await page.locator(".product-jump-nav a").evaluateAll(nodes=>nodes.map(a=>a.getAttribute("href")));
    expect(navigation.length).toBeGreaterThan(0);
    const status=path==="/projetos/bevans"?(en?"Pilot":"Piloto"):"Demo";
    await expect(page.locator("#estado-atual h2")).toHaveText(status);
    if(en)expect({links,navigation}).toEqual(ptCase);else ptCase={links,navigation};
   }
   if(path==="/"){
    await expect(page.locator(".studio-opening .hero-ci-line,.studio-opening .lead")).toHaveCount(0);
    await expect(page.locator("#sobre > div > p")).toHaveText(en?["I am a Computer Networks technician and a Systems Analysis and Development student at UNINASSAU Caruaru. I work as an apprentice in goods receiving at Novo Atacarejo and have also provided temporary on-site IT support.","In my projects, I build web and mobile applications, from interfaces to APIs and databases. I am looking for an internship or a junior full-stack development role."]:["Sou técnico em Redes de Computadores e curso Análise e Desenvolvimento de Sistemas na UNINASSAU Caruaru. Trabalho como jovem aprendiz no recebimento de mercadorias do Novo Atacarejo e também tive uma experiência temporária com suporte presencial em TI.","Nos meus projetos, desenvolvo aplicações web e mobile, da interface à API e ao banco de dados. Busco uma oportunidade de estágio ou uma vaga de desenvolvimento full stack júnior."]);
    await expect(page.locator("#sobre a")).toHaveCount(0);
    await expect(page.locator("#trajetoria .timeline-date")).toHaveText(en?["2022–2024","2025–present","2026–present","2026"]:["2022–2024","2025–atual","2026–atual","2026"]);
    await expect(page.locator("#trajetoria li").last().locator("strong")).toHaveText(en?"IT support coverage":"Cobertura em TI");
   }
   if(path==="/projetos/bevans") await expect(page.locator('a[href="https://github.com/pethersonzada/bevans-backend/actions/runs/48108361796"]').first()).toBeAttached();
   if(path==="/projetos"){
    await expect(page.locator("#ci-publico")).toHaveCount(0);await expect(page.locator(".catalog-compact-projects .home-project-row")).toHaveCount(7);
   }
  }
 }
});
