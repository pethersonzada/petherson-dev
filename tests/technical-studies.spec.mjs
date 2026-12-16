import {test,expect} from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
for(const en of [false,true])test("Technical case studies "+(en?"EN":"PT"),async({page})=>{
 const prefix=en?"/en":"";
 await page.goto(prefix||"/");
 await page.getByRole("link",{name:en?"Read technical case studies":"Ler estudos de caso técnicos"}).click();
 await expect(page).toHaveURL(new RegExp(prefix+"/estudos-tecnicos/?$"));
 await expect(page.getByRole("heading",{level:1})).toHaveText(en?"Technical case studies":"Estudos de caso técnicos");
 for(const id of ["bevans","mcp","ai-video-creator","android"])await expect(page.locator("#"+id)).toBeVisible();
 const audit=await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa"]).analyze();
 expect(audit.violations).toEqual([]);
});
