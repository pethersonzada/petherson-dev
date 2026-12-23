import {test,expect} from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
for(const scheme of ["light","dark"])for(const url of ["/","/projetos","/projetos/bevans","/projetos/devproof","/projetos/marketplace-de-servicos","/projetos/rm-control","/projetos/face-recognition","/projetos/helpdesk-ti"]){
 test("A rota has no WCAG AA violations in "+scheme+" "+url,async({page})=>{
  await page.emulateMedia({colorScheme:scheme,reducedMotion:"reduce"});
  await page.goto(url);
   await expect(page.locator("html")).toHaveAttribute("data-theme",scheme);
   await page.evaluate(()=>document.fonts.ready);
   const result=await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa"]).analyze();
   expect(result.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))}))).toEqual([]);
 });
}
test("Motion is disabled under reduced motion and product screens remain available",async({page})=>{
 await page.setViewportSize({width:393,height:700});await page.emulateMedia({reducedMotion:"reduce"});await page.goto("/");
 await expect(page.locator(".studio-opening img")).toHaveCount(0);await expect(page.locator(".studio-name-word>span").first()).toHaveCSS("animation-name","none");
 await page.evaluate(()=>scrollTo(0,180));await expect(page.locator(".studio-work-heading")).toHaveCSS("animation-name","none");
 await page.goto("/projetos/devproof");await expect(page.locator(".experience-home")).toHaveCount(0);
 await expect(page.locator(".experience-case[data-product=devproof] .case-product-preview")).toBeVisible();await page.locator("#detalhes > summary").click();await expect(page.locator(".experience-case .case-diagram")).toBeVisible();
});
test("Sete projetos mantêm identidade visual e ícones próprios",async({page})=>{
 const cards=page.locator(".catalog-compact-projects .home-project-row");
 for(const scheme of ["light","dark"]){
  await page.emulateMedia({colorScheme:scheme});
  await page.goto("/projetos");
  await expect(cards).toHaveCount(7);
  await expect(page.locator("html")).toHaveAttribute("data-theme",scheme);
  await expect(page.locator("body")).toHaveCSS("background-color",scheme==="dark"?"rgb(20, 20, 25)":"rgb(244, 245, 247)");
  for(const card of await cards.all()){
   const icon=card.locator(".home-project-icon-"+scheme);
   await icon.scrollIntoViewIfNeeded();
   await expect(icon).toBeVisible();
   await expect.poll(()=>icon.evaluate(img=>img.complete&&img.naturalWidth>0)).toBe(true);
  }
 }
 const paths=await cards.locator(".home-project-icon-light").evaluateAll(images=>images.map(img=>img.getAttribute("src")));
 expect(new Set(paths).size).toBe(7);
});

// Cada combinação tem um contexto novo e seu próprio orçamento de tempo.
for(const width of [360,390,430,1366])for(const lang of ["/","/en"])for(const colorScheme of ["light","dark"])test("Featured heading never overlaps BeVans at "+width+" "+lang+" "+colorScheme,async({page})=>{
 await page.setViewportSize({width,height:width<760?844:768});
 await page.emulateMedia({colorScheme,reducedMotion:"reduce"});
 await page.goto(lang,{waitUntil:"domcontentloaded"});
 await expect(page.locator("html")).toHaveAttribute("data-theme",colorScheme);
 await expect(page.locator(".studio-work-heading")).toBeVisible();
 await expect(page.locator('.home-project-row[data-product="bevans"]')).toBeVisible();
 await page.evaluate(()=>document.fonts.ready);
 const head=await page.locator(".studio-work-heading").boundingBox(),card=await page.locator('.home-project-row[data-product="bevans"]').boundingBox();
 const gap=24;
 await expect(page.locator(".studio-work-heading")).toHaveCSS("margin-bottom",`${gap}px`);
 // DOMRect no Firefox pode devolver 23.99994 para um intervalo CSS de 24 px.
 expect(card.y-head.y-head.height).toBeGreaterThanOrEqual(gap-0.001);
 await expect(page.locator(".studio-work-heading a")).toHaveCount(1);
 await expect(page.locator(".studio-work-heading > a")).toHaveCount(1);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
});

for(const [width,height] of [[1366,768],[390,844],[360,800]])test("RM Control through contact and footer remain reachable "+width,async({page})=>{
 await page.setViewportSize({width,height});await page.goto("/");
 await expect(page.locator(".route-van,.route-progress,.route-channel")).toHaveCount(0);
 for(const selector of [".home-project-row[data-product=rm-control] h3 a",".studio-work-heading > a","#contato a[href^='mailto:']","#contato .copy-email-button","footer a"]){const target=page.locator(selector);await target.scrollIntoViewIfNeeded();await expect(target).toBeInViewport();await expect(target).toBeVisible();}
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
});

// Home layout is complete before scrolling.
test("Home sections retain their full layout before scrolling",async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto("/",{waitUntil:"domcontentloaded"});
 await expect(page.locator(".route-progress,.route-channel,.route-van")).toHaveCount(0);
 await page.evaluate(()=>document.fonts.ready);
 const sections=await page.locator(".studio-opening~section").evaluateAll(nodes=>nodes.map(node=>({id:node.id,visibility:getComputedStyle(node).contentVisibility||"visible"})));
 expect(sections.map(section=>section.id)).toEqual(["projetos","sobre","contato"]);
 await expect(page.locator("#contato")).toBeVisible();
 expect(sections.every(section=>section.visibility==="visible")).toBe(true);
});

// O shell do case não pode depender da chegada do artigo para definir a marca.
for(const route of ["/projetos/rm-control","/en/projetos/rm-control","/projetos/bevans","/en/projetos/bevans"])test("Case brand is stable before the article arrives "+route,async({page})=>{
 await page.setViewportSize({width:412,height:823});
 await page.goto(route);
 await page.evaluate(()=>document.fonts.ready);
 await expect(page.locator("header.bar")).toHaveClass(/experience-chrome/);
 if(route.endsWith("/bevans"))await expect(page.locator("header.bar")).toHaveClass(/experience-mobile-case/);
 else await expect(page.locator("header.bar")).not.toHaveClass(/experience-mobile-case/);
 const before=await page.locator("header.bar .brand-name").evaluate(node=>({width:node.getBoundingClientRect().width,font:getComputedStyle(node).fontFamily}));
 await page.locator("article.experience-case").evaluate(node=>node.classList.remove("experience-case","project-editorial-case"));
 const after=await page.locator("header.bar .brand-name").evaluate(node=>({width:node.getBoundingClientRect().width,font:getComputedStyle(node).fontFamily}));
 expect(after).toEqual(before);
 await page.goto(route.startsWith("/en/")?"/en/projetos":"/projetos");
 await expect(page.locator("header.bar")).not.toHaveClass(/experience-mobile-case/);
});
