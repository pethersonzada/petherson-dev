import {test,expect} from "@playwright/test";
import {cases} from "../src/app/data/cases";
import {englishCases} from "../src/app/data/english";
for(const en of [false,true])test("Every documented link remains available in source and evidence groups "+(en?"EN":"PT"),async({page})=>{
 for(const project of en?englishCases:cases){
  await page.goto((en?"/en":"")+"/projetos/"+project.slug);
  await page.locator("#detalhes > summary").click();
  const source=page.locator("#codigo");
  const links=await source.locator("a").evaluateAll(nodes=>nodes.map(n=>n.getAttribute("href")));
  expect(links.sort()).toEqual(project.links.map(([,url])=>url).sort());
  const evidence=source.locator(".case-evidence");
  if(await evidence.count()){await expect(evidence).toHaveJSProperty("open",false);await evidence.locator("summary").click();await expect(evidence).toHaveJSProperty("open",true);await expect(evidence.locator("a").first()).toBeVisible();}
 }
});
