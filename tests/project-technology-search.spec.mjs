import {test,expect} from "@playwright/test";
import {caseTechnologies,matchesCase} from "../src/app/data/caseTechnologies.mjs";
const expected={
 "Java":["bevans"],"JAVA 21":["bevans"],"Spring Boot":["bevans"],"Python":["bevans","rm-control","face-recognition","helpdesk-ti"],"TypeScript":["bevans","devproof","rm-control","marketplace-de-servicos"],"JavaScript":["bevans","marketplace-de-servicos","face-recognition","helpdesk-ti"],"React":["bevans","devproof","rm-control","marketplace-de-servicos","face-recognition"],"React Native":["bevans"],"Next.js":["bevans","devproof","marketplace-de-servicos","face-recognition"],"PostgreSQL":["bevans","rm-control","marketplace-de-servicos","face-recognition"],"FastAPI":["bevans","rm-control","helpdesk-ti","face-recognition"],"Docker":["rm-control","marketplace-de-servicos","helpdesk-ti"]};
test("Exact technology aliases and Java/JavaScript distinction",()=>{
 for(const [term,slugs] of Object.entries(expected))expect(Object.keys(caseTechnologies).filter(slug=>matchesCase({slug,name:slug},term)).sort()).toEqual([...slugs].sort());
 expect(matchesCase({slug:"marketplace-de-servicos",name:"Marketplace de Serviços"},"servicos")).toBe(true);
 expect(matchesCase({slug:"devproof",name:"DevProof"},"Java")).toBe(false);
});
for(const en of [false,true])test("Technology search and combined filters "+(en?"EN":"PT"),async({page})=>{
 await page.goto((en?"/en":"")+"/projetos");await page.locator(".secondary-discovery").first().locator(":scope > summary").click();const filter=page.locator(".case-filter"),input=filter.getByRole("searchbox");
 for(const [term,slugs] of Object.entries(expected)){
  await input.fill(term);await expect(filter.locator(".search-project")).toHaveCount(slugs.length);
  for(const slug of slugs)await expect(filter.locator('.search-project[data-product="'+slug+'"]')).toBeVisible();
 }
 await input.fill("JAVA");await filter.getByRole("button",{name:"Spring Boot",exact:true}).click();await expect(filter.locator('.search-project[data-product="bevans"]')).toBeVisible();
 await filter.getByRole("button",{name:"TypeScript",exact:true}).click();await expect(filter.locator(".search-project")).toHaveCount(1);
 await input.fill("inexistente");await expect(filter.locator(".empty-state")).toBeVisible();await filter.getByRole("button",{name:en?"Show all projects":"Mostrar todos os projetos"}).click();await expect(filter.locator(".search-project")).toHaveCount(6);
 await filter.locator(".technology-more summary").click();await filter.getByRole("button",{name:"PostgreSQL",exact:true}).click();await expect(filter.locator(".search-project")).toHaveCount(4);
 await filter.getByRole("button",{name:en?"Clear filters":"Limpar filtros"}).click();await expect(filter.locator(".search-project")).toHaveCount(6);
});
