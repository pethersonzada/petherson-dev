import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
async function prepareClipboard(page, context, browserName) {
 if(browserName==="chromium"){await context.grantPermissions(["clipboard-read","clipboard-write"]);return;}
 // Browser permission APIs differ; exercise the same application path with a deterministic Clipboard API.
 await page.addInitScript(()=>{let value="";Object.defineProperty(navigator,"clipboard",{configurable:true,value:{writeText:async text=>{value=text;},readText:async()=>value}});});
}
const routes = [
  "/",
  "/projetos",
  "/curriculo",
  "/projetos/bevans",
  "/projetos/marketplace-de-servicos",
  "/projetos/helpdesk-ti",
  "/projetos/inexistente",
];
for (const route of routes) {
  test(`Layout, conteúdo e acessibilidade em ${route}`, async ({ page }) => {
    const errors = [];
    page.on("pageerror", (err) => errors.push(err.message));
    const response = await page.goto(route);
    expect(response.status()).toBe(route.endsWith("inexistente") ? 404 : 200);
    await expect(page.locator("h1")).toHaveCount(1);
    for (const width of [320, 375, 390, 768, 1024, 1440, 1920]) {
      await page.setViewportSize({ width, height: 900 });
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
        `overflow em ${width}`,
      ).toBeLessThanOrEqual(width);
    }
    for (const img of await page.locator("main img:visible").all()) {
      await img.scrollIntoViewIfNeeded();
      await expect
        .poll(() => img.evaluate((i) => i.complete && i.naturalWidth > 0 && !i.classList.contains("case-deferred-placeholder")))
        .toBe(true);
    }
    const result = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"])
      .analyze();
    expect(result.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))}))).toEqual([]);
    expect(errors).toEqual([]);
  });
}
test("Navegação por teclado e retorno ao catálogo", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByText("Pular para o conteúdo")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
  await page.locator('.studio-spread[data-product="bevans"]').locator(".spread-title a").click();
  await expect(page).toHaveURL(/\/projetos\/bevans$/);
  await page.locator(".case-breadcrumb").click();
  await expect(page).toHaveURL(/\/projetos$/);
  await expect(page.locator("h1")).toHaveText("Projetos.");
});
// A segunda jornada começa em uma página nova, sem misturar goto com navegação SPA pendente.
test("Catálogo, filtro e retorno ao case", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".studio-work-heading")).toBeVisible();
  await page.getByRole("link", { name: /Todos os projetos/ }).click();
  await expect(page).toHaveURL(/\/projetos$/);
  await expect(page.locator("h1")).toHaveText("Projetos.");
  await page.locator(".secondary-discovery").last().locator("summary").click();
  await page.getByRole("button", { name: "Automação" }).click();
  await expect(page.locator(".catalog-browser").getByRole("status")).toHaveText("2 projetos");
  await page.locator('.studio-spread[data-product="bevans"]').locator(".spread-title a").click();
  await expect(page.locator("h1")).toHaveText("BeVans");
  await page.locator(".case-breadcrumb").click();
  await expect(page.locator("h1")).toHaveText("Projetos.");
});
test("Contato por e-mail e feedback da cópia", async ({ page, context, browserName }) => {
  await prepareClipboard(page,context,browserName);
  await page.goto("/");
  await page.getByRole("navigation",{name:"Principal"}).getByRole("link",{name:"Contato",exact:true}).click();
  const email = page.locator("#contato").getByRole("link", { name: "pethersonzada@gmail.com" });
  await expect(email).toHaveAttribute("href", "mailto:pethersonzada@gmail.com");
  await page.locator("#contato").getByRole("button", { name: "Copiar e-mail" }).click();
  await expect(page.locator("#contato").getByRole("status")).toHaveText("E-mail copiado.");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    "pethersonzada@gmail.com",
  );
});
test("Sitemap, canonical, imagem social e robots", async ({
  page,
  request,
}) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  for (const route of routes.slice(0, -1)) {
    await page.goto(route);
    const url = "https://petherson.dev" + route;
    expect(sitemap).toContain(url);
    const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
    expect(new URL(canonical).href).toBe(new URL(url).href);
    expect(
      await page.locator('meta[property="og:image"]').getAttribute("content"),
    ).toContain("/social.png");
  }
  expect((await request.get("/social.png")).ok()).toBe(true);
  expect(await (await request.get("/robots.txt")).text()).toContain(
    "sitemap.xml",
  );
});

test("Sinais locais usam apenas o nome da ação e o slug conhecido", async ({ page }) => {
  await page.addInitScript(() => {
    window.sinais = JSON.parse(sessionStorage.getItem("test-signals")||"[]");
    window.addEventListener("portfolio:evento", event => {window.sinais.push(event.detail);sessionStorage.setItem("test-signals",JSON.stringify(window.sinais));});
  });
  await page.goto("/projetos?email=dado-privado");
  await page.locator('.studio-spread[data-product="bevans"]').locator(".spread-title a").click();
  await expect.poll(()=>page.evaluate(()=>window.sinais.map(e=>e.nome))).toEqual(["project_view","case_study_view"]);
  await page.getByRole("link", { name: "Contato", exact: true }).click();
  expect(await page.evaluate(() => window.sinais)).toEqual([
    { nome: "project_view", propriedades: {} },
    { nome: "case_study_view", propriedades: { projeto: "bevans" } },
    { nome: "contact_click", propriedades: { projeto: "bevans" } },
  ]);
});

test("Falha ao copiar mantém o endereço disponível e anuncia a alternativa", async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(navigator, "clipboard", {
    value: { writeText: async () => { throw new Error("Permissão negada"); } },
  }));
  await page.goto("/");
  await page.locator("#contato").getByRole("button", { name: "Copiar e-mail" }).click();
  await expect(page.locator("#contato").getByRole("status")).toContainText("copiar manualmente");
  await expect(page.locator("#contato").getByRole("link", { name: "pethersonzada@gmail.com" })).toBeVisible();
});

test("Cabeçalhos de defesa e 404 preservam a navegação", async ({page}) => {
  const result = await page.goto("/rota-que-nao-existe");
  expect(result.status()).toBe(404);
  expect(result.headers()["content-security-policy"]).toContain("frame-ancestors 'none'");
  expect(result.headers()["x-content-type-options"]).toBe("nosniff");
  await page.getByRole("link", {name:"Voltar aos projetos"}).click();
  await expect(page).toHaveURL(/\/projetos$/);
});

test("Ativações de canais emitem um sinal por ação", async ({ page, context, browserName }) => {
  await prepareClipboard(page,context,browserName);
  await page.addInitScript(() => {
    window.sinais = JSON.parse(sessionStorage.getItem("test-signals")||"[]");
    window.addEventListener("portfolio:evento", e => {window.sinais.push(e.detail.nome);sessionStorage.setItem("test-signals",JSON.stringify(window.sinais));});
    // Mantém o teste nos documentos locais e preserva a propagação normal do clique.
    document.addEventListener("click", e => {
      if (e.target.closest?.('a[href^="https:"], a[href^="mailto:"]')) e.preventDefault();
    }, true);
  });
  await page.goto("/");
  for (const nome of ["contact_click", "email_click", "linkedin_click", "github_click"]) {
    await page.locator(`a[data-evento="${nome}"]`).first().click();
  }
  await page.locator("#contato").getByRole("button", {name:"Copiar e-mail"}).click();
  await expect(page.locator("#contato").getByRole("status")).toHaveText("E-mail copiado.");
  expect(await page.evaluate(() => window.sinais)).toEqual([
    "contact_click", "email_click", "linkedin_click", "github_click", "email_copy",
  ]);
  await page.locator('.studio-spread[data-product="bevans"]').locator(".spread-title a").click();
  await expect.poll(()=>page.evaluate(()=>window.sinais.at(-1))).toBe("case_study_view");
  await page.locator('a[data-evento="demo_click"]').first().click();
  expect(await page.evaluate(() => window.sinais.slice(-2))).toEqual(["case_study_view","demo_click"]);
});

test("Home apresenta perfil e projeto principal com links funcionais", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".studio-opening h1")).toHaveText("Miguel Petherson.");
  await expect(page.locator(".studio-hero-social a")).toHaveCount(2);
  await expect(page.locator(".studio-hero-social a").first()).toHaveAttribute("href", "https://github.com/pethersonzada");
  await expect(page.locator('.studio-spread[data-product="bevans"]')).toContainText("BeVans");
  await expect(page.locator('.studio-spread[data-product="bevans"]').locator(".spread-title a")).toHaveAttribute("href", "/projetos/bevans/");
  await expect(page.locator("p.home-skills")).toHaveCount(0);await expect(page.locator(".studio-hero-details p")).toHaveText("React Native · Java · Spring Boot · TypeScript");
});

test("Tipografia editorial usa famílias distintas com fontes carregadas", async ({page}) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  const fonts = await page.evaluate(() => ({
    body: getComputedStyle(document.body).fontFamily,
    heading: getComputedStyle(document.querySelector("h1")).fontFamily,
  }));
  expect(fonts.body.toLowerCase()).toContain("geist");
  expect(fonts.heading.toLowerCase()).toContain("system-ui");
  expect(await page.evaluate(()=>document.fonts.check("800 32px "+getComputedStyle(document.querySelector("h1")).fontFamily.split(",")[0]))).toBe(true);
  expect(fonts.body).not.toEqual(fonts.heading);
});

test("Temas respeitam o sistema e persistem as escolhas", async ({page,browser}) => {
  await page.emulateMedia({colorScheme:"dark"});
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-theme","dark");
  await page.getByRole("button",{name:/Tema: Automático/}).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme","light");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme","light");
  await page.getByRole("button",{name:/Tema: Claro/}).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme","dark");
  await page.getByRole("button",{name:/Tema: Escuro/}).click();
  await page.emulateMedia({colorScheme:"light"});
  await expect(page.locator("html")).toHaveAttribute("data-theme","light");
  // Retain the explicit light-theme audit, after the theme transitions.
  await page.getByRole("button",{name:/Tema: Automático/}).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme","light");
  // A fresh, light-theme context avoids retaining instrumented documents and media transitions.
  const url=page.url();
  await page.close();
  const auditContext=await browser.newContext({colorScheme:"light",reducedMotion:"no-preference"});
  try {
    const audit=await auditContext.newPage();
    await audit.goto(url);
    await expect(audit.locator("html")).toHaveAttribute("data-theme","light");
    await audit.evaluate(()=>document.fonts.ready);
    await audit.locator(".studio-opening").evaluate(async el=>{await Promise.allSettled(el.getAnimations({subtree:true}).map(a=>a.finished));});
    const result=await new AxeBuilder({page:audit}).withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa"]).analyze();
    expect(result.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))}))).toEqual([]);
  } finally { await auditContext.close(); }
});
test("Trajetória e currículo exibem formação e experiência verificáveis",async({page})=>{
  await page.goto("/");
  await expect(page.locator("#trajetoria")).toContainText("Novo Atacarejo");
  await page.getByRole("link",{name:"Currículo",exact:true}).first().click();
  await expect(page).toHaveURL(/curriculo$/);
  await expect(page.locator(".resume-paper")).toContainText("ETE Maria José Vasconcelos");
  await expect(page.getByRole("button",{name:"Imprimir ou salvar em PDF"})).toBeVisible();
  await page.emulateMedia({media:"print"});
  await expect(page.locator(".resume-paper")).toBeVisible();
  await expect(page.locator(".resume-tools")).toBeHidden();
});
test("Demonstração BeVans representa identidade, presença, viagem e localização",async({page})=>{
 await page.goto("/projetos/bevans#demonstracao");
 const demo=page.locator("#demonstracao");
 await expect(demo.getByRole("status")).toContainText("Aguardando identidade");
 await demo.getByRole("button",{name:"Validar identidade"}).click();
 await expect(demo.getByRole("status")).toContainText("Spring Boot valida");
 await demo.getByRole("button",{name:"Confirmar presença"}).click();
 await expect(demo.locator(".system-node").filter({hasText:"PostgreSQL"})).toContainText("Presença salva");
 await demo.getByRole("button",{name:"Iniciar viagem"}).click();
 await expect(demo.locator(".system-node").filter({hasText:"PostgreSQL"})).toContainText("Viagem ativa");
 await demo.getByRole("button",{name:"Atualizar localização"}).click();
 await expect(demo.locator(".system-node").filter({hasText:"Mapbox"})).toContainText("Mapa atualizado");
 await expect(demo.getByRole("status")).toContainText("GPS em campo ainda pendente");
 await demo.getByRole("button",{name:"Reiniciar"}).click();
 await expect(demo.getByRole("status")).toContainText("Aguardando identidade");
 await page.locator('.product-jump-nav a[href="#telas"]').click();await expect(page.locator("#telas .case-thumb")).toHaveCount(12);
});


test("Destaque BeVans mostra capturas reais do painel e GPS", async ({page}) => {
  for (const route of ["/", "/en"]) {
    await page.goto(route);
    const showcase=page.locator('.studio-spread[data-product="bevans"] .spread-art');
    await expect(showcase).toHaveCount(1);await expect(showcase.locator("img")).toHaveCount(3);
    for(const name of ["bevans-painel-atual-demo.jpg","bevans-navegacao-clara-demo.jpg","bevans-rota-escura-demo.jpg"]){
      const img=showcase.locator('img[src$="/'+name+'"]');await expect(img).toHaveCount(1);await img.scrollIntoViewIfNeeded();await expect.poll(()=>img.evaluate(n=>n.complete&&n.naturalWidth>0)).toBe(true);
    }
    await expect(page.locator('.studio-spread[data-product="bevans"] .spread-title a')).toHaveAttribute("href",route==="/" ? "/projetos/bevans/" : "/en/projetos/bevans/");
    await expect(showcase.locator("figcaption")).toHaveCount(0);
    for(const width of [1366,390]){await page.setViewportSize({width,height:width===1366?768:844});const frames=await showcase.locator(".spread-screen img").evaluateAll(nodes=>nodes.map(n=>({w:n.offsetWidth,h:n.offsetHeight,angle:getComputedStyle(n).transform})));expect(frames).toHaveLength(3);expect(frames.every(n=>n.w>0&&n.h>n.w)).toBe(true);expect(frames.every(n=>n.h/n.w>1.8&&n.h/n.w<2.4)).toBe(true);expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);}
  }
});
