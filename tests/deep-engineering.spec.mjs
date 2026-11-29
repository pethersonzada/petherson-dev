import {test,expect} from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
test("Command palette mounts only on demand and restores focus",async({page})=>{
 await page.goto("/");await expect(page.locator(".quick-dialog")).toHaveCount(0);
 const trigger=page.getByRole("button",{name:"Navegação rápida (Ctrl K)"});await trigger.focus();await page.keyboard.press("Control+k");await expect(page.getByRole("dialog",{name:"Navegação rápida"})).toBeVisible();await page.keyboard.press("Escape");await expect(page.locator(".quick-dialog")).toHaveCount(0);await expect(trigger).toBeFocused();
});
test("Playground validates inputs and simulates only local contract examples",async({page})=>{
 await page.setViewportSize({width:360,height:800});await page.goto("/projetos/bevans");
 const section=page.locator("#playground");await expect(section.locator("textarea")).toHaveCount(0);await section.getByRole("button",{name:"Abrir playground"}).click();
 await section.getByRole("combobox",{name:"Endpoint",exact:true}).selectOption("3");await section.getByRole("button",{name:"Executar simulação"}).click();await expect(section).toContainText("SUCESSO");await expect(section).toContainText("simulado, não medido");
 await section.getByRole("textbox").fill('{"usuarioId":1,"turmaId":2,"status":"INVALIDO"}');await section.getByRole("button",{name:"Executar simulação"}).click();await expect(section.getByRole("heading",{name:"400 Bad Request"})).toBeVisible();
 await section.getByRole("textbox").fill("{");await section.getByRole("button",{name:"Executar simulação"}).click();await expect(section.getByRole("alert")).toContainText("JSON válido");
 await section.getByRole("button",{name:"Restaurar exemplo"}).click();await section.getByRole("combobox",{name:"Cenário",exact:true}).selectOption("401");await section.getByRole("button",{name:"Executar simulação"}).click();await expect(section.getByRole("heading",{name:"401 Unauthorized"})).toBeVisible();await expect(section).toContainText("api.example.invalid");
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
 const axe=await new AxeBuilder({page}).include("#playground").withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa"]).analyze();expect(axe.violations.map(v=>v.id)).toEqual([]);
});
test("ADRs are browsable and dossier prints without interactive UI",async({page})=>{
 for(const prefix of ["","/en"]){await page.goto(prefix+"/projetos/bevans");const section=page.locator("#adrs");await expect(section.locator("details")).toHaveCount(3);await section.locator("summary").nth(1).click();await expect(section.locator("details").nth(1)).toHaveAttribute("open","");await expect(section.locator("details").nth(1)).toContainText("Expo Go");await page.emulateMedia({media:"print"});await expect(page.locator(".case-dossier")).toBeVisible();await expect(page.locator(".case-dossier")).toContainText("ADR-03");await expect(section).toBeHidden();await expect(page.locator(".case-print-button")).toBeHidden();await page.emulateMedia({media:"screen"});}
});
test("HelpDesk outage and Marketplace scope remain explicit",async({page})=>{
 await page.goto("/en/projetos/helpdesk-ti");const s=page.locator("#playground");await s.getByRole("button",{name:"Open playground"}).click();await s.getByRole("combobox",{name:"Endpoint",exact:true}).selectOption("1");await s.getByRole("combobox",{name:"Scenario",exact:true}).selectOption("503");await s.getByRole("button",{name:"Run simulation"}).click();await expect(s.getByRole("heading",{name:"503 Service Unavailable"})).toBeVisible();await page.goto("/en/projetos/marketplace-de-servicos");await expect(page.locator("#playground")).toHaveCount(0);await expect(page.locator("#adrs details")).toHaveCount(2);
});

test("English project alias redirects to canonical case",async({page})=>{await page.goto("/en/projects/bevans");await expect(page).toHaveURL(/\/en\/projetos\/bevans$/);await expect(page.locator(".case-print-button")).toBeVisible();});
test("Playground cURL copy uses a non-production host",async({page})=>{await page.addInitScript(()=>Object.defineProperty(navigator,"clipboard",{configurable:true,value:{writeText:async v=>{window.playgroundCopied=v;}}}));await page.goto("/en/projetos/bevans");const s=page.locator("#playground");await s.getByRole("button",{name:"Open playground"}).click();await s.getByRole("combobox",{name:"Endpoint",exact:true}).selectOption("1");await s.getByRole("button",{name:"Run simulation"}).click();await s.getByRole("button",{name:"Copy cURL"}).click();await expect(s).toContainText("cURL copied.");expect(await page.evaluate(()=>window.playgroundCopied)).toContain("https://api.example.invalid/auth/login");});

test("Gallery dialog is imported only when requested",async({page})=>{await page.goto("/projetos/bevans");await expect(page.locator(".gallery-dialog")).toHaveCount(0);const trigger=page.locator(".gallery-trigger").first();await trigger.click();await expect(page.locator(".gallery-dialog")).toBeVisible();await page.keyboard.press("Escape");await expect(page.locator(".gallery-dialog")).toHaveCount(0);await expect(trigger).toBeFocused();});

test("Early local link signals do not depend on React hydration",async({page})=>{await page.addInitScript(()=>{window.earlySignals=[];window.addEventListener("portfolio:evento",e=>window.earlySignals.push(e.detail));});await page.route("**/_next/static/chunks/*.js",r=>r.abort());await page.goto("/",{waitUntil:"domcontentloaded"});await page.locator('a[data-evento="contact_click"]').first().click();expect(await page.evaluate(()=>window.earlySignals)).toContainEqual({nome:"contact_click",propriedades:{}});await expect(page.getByRole("button",{name:"Copiar e-mail"})).toBeDisabled();});
