import {test,expect} from "@playwright/test";
for(const en of [false,true]){
 const prefix=en?"/en":"";
 test("Career home is concise and flagship begins above desktop fold "+prefix,async({page})=>{
  await page.setViewportSize({width:1366,height:768});await page.goto(prefix||"/");
  await expect(page.locator("h1")).toContainText(en?"Junior full-stack developer":"Dev Full Stack Júnior");
  await expect(page.locator(".career-hero .actions .button")).toHaveCount(2);
  await expect(page.locator("#projetos .project")).toHaveCount(2);
  await expect(page.locator("#projetos a[href$='/bevans']")).toHaveCount(0);
  await expect(page.locator("#servicos,.github-card")).toHaveCount(0);
  const order=await page.locator("main > section").evaluateAll(nodes=>nodes.map(n=>n.id||"hero"));
  expect(order).toEqual(["hero","bevans","projetos","sobre","contato"]);
  expect(await page.locator("#flagship-title").evaluate(n=>n.getBoundingClientRect().top)).toBeLessThan(768);
  await page.setViewportSize({width:360,height:800});expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
 });
 test("Case narratives precede closed engineering details "+prefix,async({page})=>{
  for(const slug of ["bevans","marketplace-de-servicos","helpdesk-ti"]){
   await page.goto(prefix+"/projetos/"+slug);
   await expect(page.locator("#detalhes")).not.toHaveAttribute("open","");
   await expect(page.locator("#arquitetura")).not.toBeVisible();
   const ids=await page.locator(".casebody > section").evaluateAll(nodes=>nodes.map(n=>n.id));
   expect(ids).toEqual(["problema","contribuicao","evidencias","decisao-1","decisao-2"]);
   await page.locator("#detalhes > summary").click();await expect(page.locator("#arquitetura")).toBeVisible();
   await page.locator("#detalhes > summary").click();await expect(page.locator("#arquitetura")).not.toBeVisible();
  }
  await page.goto(prefix+"/projetos/bevans#arquitetura");await expect(page.locator("#detalhes")).toHaveAttribute("open","");await expect(page.locator("#arquitetura")).toBeVisible();
 });
}
