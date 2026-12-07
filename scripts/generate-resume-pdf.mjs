import { mkdir, readFile, writeFile, rename } from "node:fs/promises";
import { createHash } from "node:crypto";
import { createRequire } from "node:module";
import { spawnSync } from "node:child_process";
import { dirname, join } from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { chromium } from "@playwright/test";
import ResumePaper from "../src/app/components/ResumePaper.mjs";

const require=createRequire(import.meta.url);
// Match Next production environment loading for PDF metadata and contact.
require("@next/env").loadEnvConfig(process.cwd(),false);
const {resumes}=await import("../src/app/data/resume.mjs");
const css=await readFile(new URL("../src/app/resume-print.css",import.meta.url),"utf8");
const output=new URL("../public/",import.meta.url);
await mkdir(output,{recursive:true});
const options=process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH,args:["--no-sandbox"]}:{args:["--no-sandbox"]};
async function launch(){
 try{return await chromium.launch(options);}
 catch(error){
  if(process.env.CHROMIUM_PATH||!String(error).includes("Executable doesn't exist"))throw error;
  const cli=join(dirname(require.resolve("@playwright/test/package.json")),"cli.js");
  const install=spawnSync(process.execPath,[cli,"install","chromium","--only-shell"],{stdio:"inherit",timeout:180000});
  if(install.status!==0)throw Error("Chromium installation failed");
  return chromium.launch(options);
 }
}
// Portable single-page, text-selectable fallback for build environments without
// Chromium shared libraries. Uses the same structured content, never old binaries.
function portablePdf(data){
 const width=595.28,height=841.89,left=40,right=40;
 let y=height-44;const lines=[];
 const hex=s=>Buffer.from(s,"latin1").toString("hex");
 function line(text,size,bold=false){
  if(y<35)throw Error("Resume exceeds one A4 page: "+data.lang);
  if([...text].some(c=>c.codePointAt(0)>255))throw Error("Unsupported fallback character in "+data.lang);
  lines.push("BT /"+(bold?"F2":"F1")+" "+size+" Tf 1 0 0 1 "+left+" "+y.toFixed(2)+" Tm <"+hex(text)+"> Tj ET");
  y-=size*1.32;
 }
 function paragraph(text,size,bold=false){
  // Conservative width estimate for standard Helvetica, with word wrapping.
  const limit=(width-left-right)/size;
  const measure=s=>[...s].reduce((n,c)=>n+("MW@%".includes(c)?.95:"ilI.,:;!|' ".includes(c)?.32:"mw".includes(c)?.82:.64),0);
  let row="";
  for(const word of text.split(/\s+/)){
   if(row&&measure(row+" "+word)>limit){line(row,size,bold);row=word;}else row+=(row?" ":"")+word;
  }
  if(row)line(row,size,bold);y-=2;
 }
 paragraph(data.name,20,true);paragraph(data.subtitle,11,true);
 paragraph(data.location+" · "+data.contact[0].label,9.5);
 paragraph(data.contact.slice(1).map(x=>x.label).join(" · "),9.5);
 for(const section of data.sections){
  y-=5;paragraph(section.title,11,true);
  for(const item of section.items){if(item.title)paragraph(item.title,10,true);paragraph(item.body,9.5);}
 }
 const stream=lines.join("\n")+"\n";
 const objects=["<< /Type /Catalog /Pages 2 0 R >>","<< /Type /Pages /Kids [3 0 R] /Count 1 >>","<< /Type /Page /Parent 2 0 R /MediaBox [0 0 "+width+" "+height+"] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>","<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>","<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>","<< /Length "+Buffer.byteLength(stream)+" >>\nstream\n"+stream+"endstream"];
 let pdf="%PDF-1.4\n";const offsets=[0];
 for(const [i,obj] of objects.entries()){offsets.push(Buffer.byteLength(pdf));pdf+=(i+1)+" 0 obj\n"+obj+"\nendobj\n";}
 const xref=Buffer.byteLength(pdf);pdf+="xref\n0 "+offsets.length+"\n0000000000 65535 f \n"+offsets.slice(1).map(n=>String(n).padStart(10,"0")+" 00000 n \n").join("")+"trailer\n<< /Size "+offsets.length+" /Root 1 0 R >>\nstartxref\n"+xref+"\n%%EOF\n";
 return Buffer.from(pdf,"ascii");
}
function verify(pdf,filename){
 const raw=pdf.toString("latin1");
 if(!raw.startsWith("%PDF-")||!raw.trimEnd().endsWith("%%EOF")||(raw.match(/\/Type\s*\/Page\b/g)||[]).length!==1)throw Error("Expected valid single-page PDF: "+filename);
}
let browser;
try{browser=await launch();}
catch(error){
 if(process.env.REQUIRE_CHROMIUM==="1")throw error;
 console.warn("Chromium unavailable; generating portable text PDF from the same resume data:",String(error).split("\n")[0]);
}
try{
 for(const data of Object.values(resumes)){
  let pdf;
  if(browser){
   const page=await browser.newPage();
   try{
    const html=renderToStaticMarkup(createElement(ResumePaper,{data}));
    await page.setContent('<!doctype html><html lang="'+data.lang+'"><head><meta charset="utf-8"><title>'+data.name+'</title><style>'+css+'</style></head><body>'+html+'</body></html>');
    await page.emulateMedia({media:"print"});
    await page.evaluate(()=>document.fonts.ready);
    pdf=await page.pdf({format:"A4",preferCSSPageSize:true,printBackground:true,tagged:true});
   }finally{await page.close();}
  }else pdf=portablePdf(data);
  verify(pdf,data.filename);
  const target=new URL(data.filename,output),temporary=new URL(data.filename+".tmp",output);
  await writeFile(temporary,pdf);await rename(temporary,target);
  const persisted=await readFile(target);
  if(!pdf.equals(persisted))throw Error("PDF integrity check failed: "+data.filename);
  console.log("[resume] "+data.filename+" ("+pdf.length+" bytes, SHA-256 "+createHash("sha256").update(pdf).digest("hex")+", "+(browser?"Chromium":"portable")+")");
 }
}finally{await browser?.close();}
