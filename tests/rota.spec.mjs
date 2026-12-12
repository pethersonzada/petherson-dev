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
test("The engraving and gouge dividers render without scroll effects",async({page})=>{
 await page.setViewportSize({width:393,height:700});
 await page.goto("/");
 await expect(page.locator(".road-landscape [data-landscape-road]")).toBeVisible();
 for(const divider of await page.locator(".gouge-divider").all())await expect(divider).toBeVisible();
 await expect(page.locator(".gouge-divider")).toHaveCount(2);
 for(const reducedMotion of ["no-preference","reduce"]){
  await page.emulateMedia({reducedMotion});
  await page.evaluate(()=>scrollTo(0,180));
  for(const selector of [".engraving-sky",".engraving-clouds",".engraving-sun",".engraving-ridge",".engraving-ground",".route-stop"]){
   for(const element of await page.locator(selector).all()){
    await expect(element).toHaveCSS("animation-name","none");
    await expect(element).toHaveCSS("transform","none");
   }
  }
 }
 await page.goto("/projetos/devproof");
 await expect(page.locator(".rota-home")).toHaveCount(0);
 await expect(page.locator(".rota-study.identity-devproof .case-product-preview")).toBeVisible();
 await page.locator("#detalhes > summary").click();
 await expect(page.locator(".rota-study.identity-devproof .case-diagram")).toBeVisible();
});

test("Six cases share the editorial palette and retain their own screenshots",async({page})=>{
 const cards=page.locator(".case-filter .project-identity");
 for(const scheme of ["light","dark"]){
  await page.emulateMedia({colorScheme:scheme});
  await page.goto("/projetos");
  await expect(cards).toHaveCount(6);
  await expect(page.locator("html")).toHaveAttribute("data-theme",scheme);
  expect(await cards.evaluateAll(nodes=>nodes.every(node=>{
   const style=getComputedStyle(node);
   return style.getPropertyValue("--project-accent").trim()===style.getPropertyValue("--wine").trim();
  }))).toBe(true);
 }
 const coverURLs=await cards.locator(".editorial-cover img:first-child").evaluateAll(images=>images.map(image=>image.src));
 expect(new Set(coverURLs).size).toBe(6);
});

// Cada combinação tem um contexto novo e seu próprio orçamento de tempo.
for(const width of [360,390,430,1366])for(const lang of ["/","/en"])for(const colorScheme of ["light","dark"])test("Featured heading never overlaps BeVans at "+width+" "+lang+" "+colorScheme,async({page})=>{
 await page.setViewportSize({width,height:width<760?844:768});
 await page.emulateMedia({colorScheme,reducedMotion:"reduce"});
 await page.goto(lang,{waitUntil:"domcontentloaded"});
 await expect(page.locator("html")).toHaveAttribute("data-theme",colorScheme);
 await expect(page.locator(".route-index")).toBeVisible();
 await expect(page.locator("#bevans")).toBeVisible();
 await page.evaluate(()=>document.fonts.ready);
 const head=await page.locator(".route-index").boundingBox(),card=await page.locator("#bevans").boundingBox();
 const gap=width<760?16:24;
 await expect(page.locator(".route-index")).toHaveCSS("margin-bottom",`${gap}px`);
 // DOMRect no Firefox pode devolver 23.99994 para um intervalo CSS de 24 px.
 expect(card.y-head.y-head.height).toBeGreaterThanOrEqual(gap-0.001);
 await expect(page.locator(".route-index a")).toHaveCount(0);
 await expect(page.locator(".route-catalog-end a")).toHaveCount(1);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
});

for(const [width,height] of [[1366,768],[390,844],[360,800]])test("Marketplace through contact and footer remain reachable "+width,async({page})=>{
 await page.setViewportSize({width,height});await page.goto("/");
 await expect(page.locator(".route-van,.route-progress,.route-channel")).toHaveCount(0);
 for(const selector of [".route-marketplace-de-servicos a",".route-catalog-end a","#contato a[href^='mailto:']","#contato .copy-email-button","footer a"]){const target=page.locator(selector);await target.scrollIntoViewIfNeeded();await expect(target).toBeInViewport();await expect(target).toBeVisible();}
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
});

// Home layout is complete before scrolling.
test("Home sections retain their full layout before scrolling",async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto("/",{waitUntil:"domcontentloaded"});
 await expect(page.locator(".route-progress,.route-channel,.route-van")).toHaveCount(0);
 await page.evaluate(()=>document.fonts.ready);
 const sections=await page.locator(".hero.rota-home~section").evaluateAll(nodes=>nodes.map(node=>({id:node.id,visibility:getComputedStyle(node).contentVisibility||"visible"})));
 expect(sections.map(section=>section.id)).toEqual(["projetos","sobre"]);
 await expect(page.locator(".career-hero #contato")).toBeInViewport({ratio:1});
 expect(sections.every(section=>section.visibility==="visible")).toBe(true);
});

// O shell do case não pode depender da chegada do artigo para definir a marca.
for(const route of ["/projetos/rm-control","/en/projetos/rm-control","/projetos/bevans","/en/projetos/bevans"])test("Case brand is stable before the article arrives "+route,async({page})=>{
 await page.setViewportSize({width:412,height:823});
 await page.goto(route);
 await page.evaluate(()=>document.fonts.ready);
 await expect(page.locator("header.bar")).toHaveClass(/editorial-chrome/);
 if(route.endsWith("/bevans"))await expect(page.locator("header.bar")).toHaveClass(/case-chrome/);
 else await expect(page.locator("header.bar")).not.toHaveClass(/case-chrome/);
 const before=await page.locator("header.bar .brand-name").evaluate(node=>({width:node.getBoundingClientRect().width,font:getComputedStyle(node).fontFamily}));
 await page.locator("article.rota-study").evaluate(node=>node.classList.remove("rota-case","rota-study"));
 const after=await page.locator("header.bar .brand-name").evaluate(node=>({width:node.getBoundingClientRect().width,font:getComputedStyle(node).fontFamily}));
 expect(after).toEqual(before);
 await page.goto(route.startsWith("/en/")?"/en/projetos":"/projetos");
 await expect(page.locator("header.bar")).not.toHaveClass(/case-chrome/);
});
