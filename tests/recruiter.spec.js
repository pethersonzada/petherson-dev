import { test, expect } from "@playwright/test";
test("Catálogo apresenta projetos selecionados e estudos adicionais", async ({page}) => {
 await page.goto("/projetos");
 await expect(page.locator(".catalog-compact-projects .home-project-row")).toHaveCount(7);
 await expect(page.locator(".catalog-curated-more .catalog-card")).toHaveCount(2);
 await expect(page.locator('.catalog-compact-projects [data-product="bevans"] h3 a')).toHaveAttribute("href","/projetos/bevans/");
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
test("Catálogo permite abrir os estudos adicionais", async ({page}) => {
 await page.goto("/projetos");
 const links=page.locator(".catalog-curated-more .catalog-card h3 a");
 await expect(links).toHaveCount(2);
 await expect(links.first()).toHaveAttribute("href",/\/projetos\/(helpdesk-ti|marketplace-de-servicos)\/?$/);
 await links.first().click();
 await expect(page).toHaveURL(/\/projetos\/(helpdesk-ti|marketplace-de-servicos)\/?$/);
});
