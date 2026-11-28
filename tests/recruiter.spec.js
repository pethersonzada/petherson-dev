import { test, expect } from "@playwright/test";
test("Estudos de caso podem ser filtrados por tecnologia e busca", async ({page}) => {
  await page.goto("/projetos");
  const filter=page.locator(".case-filter");
  await expect(filter.getByRole("article")).toHaveCount(3);
  await page.getByLabel("Filtrar por tecnologia").selectOption("Spring Boot");
  await expect(filter.getByRole("article")).toHaveCount(1);
  await expect(filter.getByRole("heading",{name:"BeVans"})).toBeVisible();
  await page.getByLabel("Buscar estudos de caso").fill("projeto inexistente");
  await expect(filter.getByRole("status")).toHaveText("0 estudos de caso encontrados");
  await page.getByRole("button",{name:"Limpar filtros"}).click();
  await expect(filter.getByRole("article")).toHaveCount(3);
});
test("BeVans oferece navegação técnica em telas pequenas", async ({page}) => {
  await page.setViewportSize({width:390,height:844});
  await page.goto("/projetos/bevans");
  await page.getByRole("navigation",{name:"Nesta página"}).getByRole("link",{name:"Arquitetura"}).click();
  await expect(page).toHaveURL(/#arquitetura$/);
  await expect(page.getByRole("heading",{name:"Arquitetura do BeVans"})).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
});
