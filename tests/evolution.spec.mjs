import {test,expect} from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
test("Compact mobile navigation supports keyboard and direct links",async({page})=>{
 await page.setViewportSize({width:360,height:800});await page.goto("/");
 const button=page.locator(".mobile-menu-toggle"),nav=page.locator("#main-navigation");
 await button.focus();await button.press("Enter");await expect(button).toHaveAttribute("aria-expanded","true");
 await expect(nav).toBeVisible();await expect(nav.locator("a")).toHaveCount(4);
 const result=await new AxeBuilder({page}).include("header.bar").withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa"]).analyze();
 expect(result.violations.map(v=>v.id)).toEqual([]);
 await page.keyboard.press("Escape");await expect(nav).toBeHidden();await expect(button).toBeFocused();
 await button.click();await nav.getByRole("link",{name:"Projetos",exact:true}).click();await expect(page).toHaveURL(/#projetos$/);await expect(page.locator("#projects-title")).toBeInViewport();
});
test("Mobile language switch and resume download remain available",async({page})=>{
 await page.setViewportSize({width:360,height:800});await page.goto("/");
 await page.locator(".mobile-menu-toggle").click();await page.getByRole("link",{name:"EN English"}).click();await expect(page).toHaveURL(/\/en\/?$/);
 const pending=page.waitForEvent("download");await page.locator(".studio-opening a[download]").click();
 expect((await pending).suggestedFilename()).toBe("Miguel-Petherson-Resume.pdf");
});
test("Canonical sharing supports clipboard and fallback",async({page})=>{
 await page.addInitScript(()=>Object.defineProperty(navigator,"clipboard",{configurable:true,value:{writeText:async v=>{window.copiedLink=v;}}}));
 await page.goto("/en/projetos/bevans?ignored=1");
 await page.getByRole("button",{name:"Copy project link"}).click();
 await expect(page.locator(".project-share")).toContainText("Link copied.");
 expect(await page.evaluate(()=>window.copiedLink)).toBe("https://petherson.dev/en/projetos/bevans");
 await page.evaluate(()=>Object.defineProperty(navigator,"clipboard",{configurable:true,value:{writeText:async()=>{throw Error("denied");}}}));
 await page.getByRole("button",{name:"Copy project link"}).click();
 await expect(page.getByRole("textbox",{name:"Project link"})).toHaveValue("https://petherson.dev/en/projetos/bevans");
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
