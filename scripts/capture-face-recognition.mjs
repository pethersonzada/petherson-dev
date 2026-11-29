import {chromium} from "@playwright/test";
import {mkdir,readFile} from "node:fs/promises";
const browser=await chromium.launch();
try{
 const page=await browser.newPage({viewport:{width:1280,height:850},deviceScaleFactor:1,colorScheme:"light"});
 const response=await page.goto("https://face-recognition-frontend-rho.vercel.app",{waitUntil:"networkidle",timeout:90000});
 if(!response?.ok())throw Error("Production site unavailable");
 await page.locator(".brand-mark").first().waitFor({state:"visible"});
 if(!await page.locator(".brand-mark").first().evaluate(img=>img.complete&&img.naturalWidth>0))throw Error("Official mark failed to load");
 await page.evaluate(()=>document.fonts.ready);
 await mkdir("public/cases",{recursive:true});
 const path="public/cases/face-recognition-landing.jpg";
 await page.screenshot({path,type:"jpeg",quality:80,animations:"disabled"});
 const bytes=await readFile(path);
 if(bytes.length<12000)throw Error("Unexpectedly small screenshot");
 console.log("Capture generated: "+path+" ("+bytes.length+" bytes)");
 // Optional transfer for review through public CI logs. The screenshot is a public page, with no submitted data.
 if(process.env.CAPTURE_LOG_BASE64==="1"){
  const encoded=bytes.toString("base64");
  for(let offset=0;offset<encoded.length;offset+=4096)console.log("CAPTURE_JPEG "+encoded.slice(offset,offset+4096));
 }
}finally{await browser.close();}
