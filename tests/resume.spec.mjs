import { test, expect } from "@playwright/test";
import { readFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { join } from "node:path";
import { resumes } from "../src/app/data/resume.mjs";

const sha=bytes=>createHash("sha256").update(bytes).digest("hex");
for(const [locale,data] of Object.entries(resumes)){
 test("Generated "+locale+" resume is downloaded intact on desktop and mobile",async({page,request})=>{
  const en=locale==="en";
  const route=en?"/en/curriculo":"/curriculo";
  const url="/"+data.filename;
  const generated=await readFile(join(process.cwd(),"public",data.filename));
  const response=await request.get(url);
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toContain("application/pdf");
  const served=await response.body();
  expect(served.subarray(0,5).toString()).toBe("%PDF-");
  expect(served.toString("latin1").trimEnd()).toMatch(/%%EOF$/);
  expect(served.toString("latin1").match(/\/Type\s*\/Page\b/g)).toHaveLength(1);
  expect(sha(served)).toBe(sha(generated));
  await page.addInitScript(()=>{window.resumeSignals=[];window.addEventListener("portfolio:evento",e=>window.resumeSignals.push(e.detail.nome));});
  for(const width of [1280,390]){
   await page.setViewportSize({width,height:900});
   await page.goto(route);
   await expect(page.locator(".resume-paper h1")).toHaveText(data.name);
   await expect(page.locator(".resume-paper")).toContainText("Face Recognition");
   const link=page.getByRole("link",{name:en?"Download Resume PDF":"Baixar currículo PDF"});
   await expect(link).toHaveAttribute("href",url);
   const downloaded=page.waitForEvent("download");
   await link.click();
   const download=await downloaded;
   expect(download.suggestedFilename()).toBe(data.filename);
   expect(sha(await readFile(await download.path()))).toBe(sha(generated));
   expect(await page.evaluate(()=>window.resumeSignals.filter(n=>n==="resume_download"))).toEqual(["resume_download"]);
   await page.emulateMedia({media:"print"});
   await expect(page.locator(".resume-paper")).toBeVisible();
   await expect(page.locator(".resume-tools")).toBeHidden();
   await page.emulateMedia({media:"screen"});
  }
 });
}

for(const en of [false,true])for(const colorScheme of ["light","dark"])test("Printing uses white paper without site chrome "+(en?"EN":"PT")+" "+colorScheme,async({page})=>{
 await page.emulateMedia({colorScheme});
 for(const route of ["/curriculo","/projetos/bevans"]){
  await page.emulateMedia({media:"screen"});
  await page.goto((en?"/en":"")+route);
  await expect(page.locator("html")).toHaveAttribute("data-theme",colorScheme);
  await page.emulateMedia({media:"print"});
  await expect(page.locator("html")).toHaveCSS("color-scheme","light");
  await expect(page.locator("body")).toHaveCSS("background-color","rgb(255, 255, 255)");
  await expect(page.locator("header.bar")).toBeHidden();
  await expect(page.locator("footer.bar")).toBeHidden();
  await expect(page.locator(route==="/curriculo"?".resume-paper":".case-dossier")).toBeVisible();
 }
});
