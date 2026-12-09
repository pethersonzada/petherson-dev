import {test,expect} from "@playwright/test";
for(const en of [false,true])test("Documented simulations change system state "+(en?"EN":"PT"),async({page})=>{
 const prefix=en?"/en":"";
 await page.setViewportSize({width:393,height:844});await page.goto(prefix+"/projetos/helpdesk-ti");await page.locator("#detalhes > summary").click();const lab=page.locator("#laboratorio");
 await lab.getByRole("button",{name:en?"Inventory unavailable":"Inventário indisponível"}).click();await expect(lab.getByRole("status")).toContainText("HTTP 503");await expect(lab.locator(".system-node.blocked")).toHaveCount(1);await expect.poll(()=>lab.locator(".system-wire.blocked").evaluateAll(edges=>edges.some(edge=>edge.getTotalLength()>0&&getComputedStyle(edge).strokeDasharray!=="none"&&edge.ownerSVGElement.getBoundingClientRect().width>0))).toBe(true);
 await lab.getByRole("button",{name:en?"Independent operation":"Operação independente"}).click();await expect(lab.getByRole("status")).not.toContainText("HTTP 503");await expect(lab.locator(".system-node.blocked")).toHaveCount(1);
 await lab.getByRole("button",{name:en?"Restore Inventory":"Restaurar Inventário"}).click();await expect(lab.locator(".system-node.blocked")).toHaveCount(0);
 await page.goto(prefix+"/projetos/marketplace-de-servicos");await page.locator("#detalhes > summary").click();const market=page.locator("#laboratorio");
 await expect(market.getByRole("button",{name:en?"Confirm":"Confirmar",exact:true})).toHaveCount(0);
 for(const label of en?["Select provider","Send request","Book time","Confirm"]:["Selecionar prestador","Enviar solicitação","Reservar horário","Confirmar"])await market.getByRole("button",{name:label,exact:true}).click();
 await expect(market.getByRole("status")).toContainText(en?"without a charge":"sem cobrança");await expect(market.locator(".system-node.active")).toHaveCount(4);
 await market.getByRole("button",{name:en?"Reset":"Reiniciar"}).click();await expect(market.locator(".system-node.active")).toHaveCount(0);
 for(const slug of ["bevans","devproof","rm-control","face-recognition","helpdesk-ti","marketplace-de-servicos"]){
  await page.goto(prefix+"/projetos/"+slug+"#arquitetura");const nodes=page.locator("#arquitetura .architecture-controls button");await expect(nodes.first()).toBeVisible();await nodes.last().focus();await page.keyboard.press("Enter");await expect(nodes.last()).toHaveAttribute("aria-pressed","true");await expect(page.locator("#arquitetura .architecture-detail h3")).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(393);
 }
});
