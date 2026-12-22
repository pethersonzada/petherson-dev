import {test,expect} from "@playwright/test";
import {caseTechnologies,matchesCase} from "../src/app/data/caseTechnologies.mjs";
const expected={
 "Java":["bevans"],"JAVA 21":["bevans"],"Spring Boot":["bevans"],"Python":["bevans","rm-control","face-recognition","helpdesk-ti"],"TypeScript":["bevans","devproof","rm-control","marketplace-de-servicos"],"JavaScript":["bevans","marketplace-de-servicos","face-recognition","helpdesk-ti"],"React":["bevans","devproof","rm-control","marketplace-de-servicos","face-recognition"],"React Native":["bevans"],"Next.js":["bevans","devproof","marketplace-de-servicos","face-recognition"],"PostgreSQL":["bevans","rm-control","marketplace-de-servicos","face-recognition"],"FastAPI":["bevans","rm-control","helpdesk-ti","face-recognition"],"Docker":["rm-control","marketplace-de-servicos","helpdesk-ti"]};
test("Exact technology aliases and Java/JavaScript distinction",()=>{
 for(const [term,slugs] of Object.entries(expected))expect(Object.keys(caseTechnologies).filter(slug=>matchesCase({slug,name:slug},term)).sort()).toEqual([...slugs].sort());
 expect(matchesCase({slug:"marketplace-de-servicos",name:"Marketplace de Serviços"},"servicos")).toBe(true);
 expect(matchesCase({slug:"devproof",name:"DevProof"},"Java")).toBe(false);
});
for(const en of [false,true])test("Catálogo mantém navegação por tecnologia e projetos "+(en?"EN":"PT"),async({page})=>{
 const prefix=en?"/en":"";
 await page.goto(prefix+"/projetos");
 const rows=page.locator(".catalog-compact-projects .home-project-row");
 await expect(rows).toHaveCount(7);
 for(const slug of ["bevans","rm-control","devproof","face-recognition"]){
  const link=page.locator('.catalog-compact-projects .home-project-row[data-product="'+slug+'"] h3 a');
  await expect(link).toHaveAttribute("href",new RegExp(prefix+"/projetos/"+slug+"/$"));
 }
 await page.locator('.catalog-compact-projects .home-project-row[data-product="bevans"] h3 a').click();
 await expect(page).toHaveURL(new RegExp(prefix+"/projetos/bevans/?$"));
 await expect(page.locator("h1")).toHaveText("BeVans");
});
