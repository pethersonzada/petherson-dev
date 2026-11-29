import {test,expect} from "@playwright/test";
for(const prefix of ["","/en"])test("Galeria Marketplace atualizada "+prefix,async({page,request})=>{
 await page.goto(prefix+"/projetos/marketplace-de-servicos");const gallery=page.locator("#telas .gallery");await expect(gallery.locator("figure")).toHaveCount(6);
 for(const image of await gallery.locator("img").all()){await image.scrollIntoViewIfNeeded();await expect.poll(()=>image.evaluate(i=>i.complete&&i.naturalWidth>0)).toBe(true);expect(await image.getAttribute("alt")).toBeTruthy();expect(await image.getAttribute("width")).toBe("1280");expect(await image.getAttribute("height")).toBe("850");}
 const files=["marketplace","marketplace-categoria","marketplace-catalogo","marketplace-perfil","marketplace-dashboard","marketplace-timeline"];for(const name of files){const response=await request.get("/cases/"+name+".webp");expect(response.ok()).toBeTruthy();expect((await response.body()).length).toBeLessThan(80000);}
 const trigger=gallery.locator(".gallery-trigger").last();await trigger.click();const dialog=page.getByRole("dialog");await expect(dialog).toBeVisible();await expect(dialog.getByRole("status")).toContainText(prefix?"6 of 6":"6 de 6");await page.keyboard.press("Escape");await expect(trigger).toBeFocused();
});
