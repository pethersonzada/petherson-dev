import { test, expect } from "@playwright/test";
test("Estudos de caso podem ser filtrados por tecnologia e busca", async ({page}) => {
  await page.goto("/projetos");
  await page.locator(".secondary-discovery").first().locator(":scope > summary").click();
  const filter=page.locator(".case-filter");
  await expect(filter.getByRole("article")).toHaveCount(6);
  await filter.getByRole("button",{name:"Spring Boot",exact:true}).click();
  await expect(filter.getByRole("article")).toHaveCount(1);
  await expect(filter.getByRole("heading",{name:"BeVans"})).toBeVisible();
  await page.getByLabel("Buscar estudos de caso").fill("projeto inexistente");
  await expect(filter.getByRole("status")).toHaveText("0 estudos de caso encontrados");
  await page.getByRole("button",{name:"Limpar filtros"}).click();
  await expect(filter.getByRole("article")).toHaveCount(6);
});
test("BeVans oferece navegação técnica em telas pequenas", async ({page}) => {
  await page.setViewportSize({width:390,height:844});
  await page.goto("/projetos/bevans");
  await page.locator("#detalhes > summary").click();
  await expect(page.locator("#detalhes")).toHaveAttribute("open","");
  await expect(page.getByRole("heading",{name:"Arquitetura do BeVans"})).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
});

test("Galeria amplia imagens e restaura foco ao fechar", async ({page}) => {
  await page.goto("/projetos/bevans");
  const trigger=page.getByRole("button",{name:/Ampliar imagem:/}).first();
  await trigger.click();
  const dialog=page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("status")).toContainText("1 de 12");
  await dialog.getByRole("button",{name:"Próxima"}).click();
  await expect(dialog.getByRole("status")).toContainText("2 de 12");
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
  await expect(trigger).toBeFocused();
});
test("Fluxo técnico demonstra a falha documentada do inventário", async ({page}) => {
  await page.goto("/projetos/helpdesk-ti");
  await page.locator(".product-interactive summary").click();
  const lab=page.locator("#laboratorio");
  await lab.getByRole("button",{name:"Inventário indisponível"}).click();
  await expect(lab.getByText("HTTP 503",{exact:true})).toBeVisible();
  await lab.getByRole("button",{name:"Operação independente"}).click();
  await expect(lab.getByText(/Listar chamados e abrir um chamado sem equipamento/)).toBeVisible();
});
test("Catálogo combina busca textual e categorias", async ({page}) => {
  await page.goto("/projetos");
  await page.locator(".secondary-discovery").last().locator("summary").click();
  const catalog=page.locator(".catalog-browser");
  await catalog.getByRole("button",{name:"Automação",exact:true}).click();
  await catalog.getByLabel("Pesquisar outros projetos").fill("OCI Instance Hunter");
  await expect(catalog.locator(".catalog-card")).toHaveCount(1);
  await catalog.getByLabel("Pesquisar outros projetos").fill("sem correspondência");
  await expect(catalog.locator(".catalog-card")).toHaveCount(0);
  await catalog.getByRole("button",{name:"Limpar busca"}).click();
  await expect(catalog.locator(".catalog-card")).toHaveCount(7);
});
