import {test,expect} from "@playwright/test";
import {projetos} from "../src/app/data/projetos.js";
import {englishProjects,englishCases} from "../src/app/data/english.js";
import {cases} from "../src/app/data/cases.js";

const additions=[
 ["Guardsent","guardsent-mobile"],
 ["Foreword","foreword-frontend"],
 ["Mercavilo","mercavilo-mobile"]
];

test("Projetos novos e Face Recognition possuem fontes verificáveis e descrições bilíngues",()=>{
 for(const [name,repo] of additions){
  const url="https://github.com/pethersonzada/"+repo;
  const pt=projetos.find(p=>p.nome===name),en=englishProjects.find(p=>p.nome===name);
  expect(pt?.url).toBe(url);
  expect(en?.url).toBe(url);
  expect(pt?.resumo?.length).toBeGreaterThan(80);
  expect(en?.resumo?.length).toBeGreaterThan(80);
  expect(pt?.grupo).toBe("Aplicações");
  expect(en?.grupo).toBe("Applications");
 }
 expect(cases.filter(p=>p.slug==="face-recognition")).toHaveLength(1);
 expect(englishCases.filter(p=>p.slug==="face-recognition")).toHaveLength(1);
 expect(cases.find(p=>p.slug==="face-recognition")?.sections.some(s=>/SQLite local/.test(s[1]))).toBe(true);
});

for(const en of [false,true]){
 const prefix=en?"/en":"";
 test("Catálogo apresenta Guardsent, Foreword, Mercavilo e estudo de caso Face Recognition "+(en?"EN":"PT"),async({page})=>{
  await page.goto(prefix+"/projetos");
  const secondary=page.locator(".secondary-discovery").last();
  await secondary.locator("summary").click();
  for(const [name,repo] of additions){
   const card=secondary.locator(".catalog-card").filter({has:page.getByRole("link",{name,exact:true})});
   await expect(card).toHaveCount(1);
   await expect(card.getByRole("link",{name,exact:true})).toHaveAttribute("href","https://github.com/pethersonzada/"+repo);
  }
  await expect(page.locator('.studio-spread[data-product="face-recognition"]')).toHaveCount(1);
  await page.locator('.studio-spread[data-product="face-recognition"] .spread-title a').click();
  await expect(page).toHaveURL(new RegExp(prefix+"/projetos/face-recognition/?$"));
  await expect(page.getByRole("heading",{level:1,name:"Face Recognition"})).toBeVisible();
 });
}
