import {test,expect} from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
test("Quick navigation searches and opens projects by keyboard",async({page})=>{
 await page.setViewportSize({width:360,height:800});await page.goto("/");
 await page.getByRole("button",{name:"Navegação rápida (Ctrl K)"}).focus();await page.keyboard.press("Control+k");
 const dialog=page.getByRole("dialog",{name:"Navegação rápida"});await expect(dialog).toBeVisible();
 await dialog.getByRole("searchbox").fill("BeVans");
 await expect(dialog.getByRole("button",{name:"BeVans",exact:true})).toBeVisible();
 await dialog.getByRole("searchbox").press("Enter");
 await expect(page).toHaveURL(/\/projetos\/bevans$/);
 await page.getByRole("button",{name:"Navegação rápida (Ctrl K)"}).click();
 await expect(dialog).toBeVisible();
 const result=await new AxeBuilder({page}).include(".quick-dialog").withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa"]).analyze();
 expect(result.violations.map(v=>v.id)).toEqual([]);
 await page.keyboard.press("Escape");await expect(dialog).not.toBeVisible();
});
test("Quick navigation switches language and offers resume download",async({page})=>{
 await page.goto("/");await page.getByRole("button",{name:"Navegação rápida (Ctrl K)"}).click();
 await page.getByRole("searchbox",{name:"Buscar páginas, projetos e ações"}).fill("Mudar para inglês");
 await page.getByRole("button",{name:"Mudar para inglês"}).click();await expect(page).toHaveURL(/\/en$/);
 await page.getByRole("button",{name:"Quick navigation (Ctrl K)"}).click();await page.getByRole("searchbox").fill("Download Resume PDF");
 const pending=page.waitForEvent("download");await page.getByRole("button",{name:"Download Resume PDF"}).click();
 expect((await pending).suggestedFilename()).toBe("Miguel-Petherson-Resume.pdf");
});
test("Canonical sharing supports clipboard and fallback",async({page})=>{
 await page.addInitScript(()=>Object.defineProperty(navigator,"clipboard",{configurable:true,value:{writeText:async v=>{window.copiedLink=v;}}}));
 await page.goto("/en/projetos/bevans?ignored=1");
 await page.getByRole("button",{name:"Copy project link"}).click();
 await expect(page.locator(".project-share")).toContainText("Link copied.");
 expect(await page.evaluate(()=>window.copiedLink)).toBe("https://petherson-dev.vercel.app/en/projetos/bevans");
 await page.evaluate(()=>Object.defineProperty(navigator,"clipboard",{configurable:true,value:{writeText:async()=>{throw Error("denied");}}}));
 await page.getByRole("button",{name:"Copy project link"}).click();
 await expect(page.getByRole("textbox",{name:"Project link"})).toHaveValue("https://petherson-dev.vercel.app/en/projetos/bevans");
});
test("Source-backed infrastructure and API documentation",async({page})=>{
 await page.goto("/projetos/bevans");await page.locator("#detalhes > summary").click();await page.locator("#infraestrutura").getByRole("button",{name:/Oracle Cloud/}).click();
 await expect(page.locator("#infraestrutura .architecture-detail")).toContainText("não foi verificado");
 await page.locator("#api").getByRole("button",{name:"POST /rota/confirmar"}).click();
 await expect(page.locator("#api")).toContainText("SUCESSO");await expect(page.locator("#api a")).toHaveAttribute("href",/RotaController\.java$/);
 await page.goto("/en/projetos/helpdesk-ti");await page.locator("#detalhes > summary").click();await page.locator("#api").getByRole("button",{name:/503/}).click();await expect(page.locator("#api")).toContainText("503 Service Unavailable");
 await page.goto("/en/projetos/marketplace-de-servicos");await page.locator("#detalhes > summary").click();await expect(page.locator("#api")).toContainText("GET /api/auth/session");await page.locator("#api").getByRole("button",{name:"POST /api/requests/{id}/booking"}).click();await expect(page.locator("#api")).toContainText("201 Created");
});
test("Structured data uses real source repositories",async({page})=>{
 await page.goto("/");let data=JSON.parse(await page.locator('script[type="application/ld+json"]').first().textContent());expect(data["@type"]).toBe("Person");
 await page.goto("/en/projetos/bevans");data=JSON.parse(await page.locator('script[type="application/ld+json"]').first().textContent());expect(data["@type"]).toBe("SoftwareSourceCode");expect(data.codeRepository).toBe("https://github.com/pethersonzada/bevans-backend");
});
