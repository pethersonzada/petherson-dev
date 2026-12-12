import {chromium} from "@playwright/test";
import {mkdir,writeFile} from "node:fs/promises";
import {spawn} from "node:child_process";
import {setTimeout as delay} from "node:timers/promises";
const base=process.env.AUDIT_URL||"http://127.0.0.1:3192",dir="redesign-evidence";
const server=process.env.AUDIT_URL?null:spawn("npm",["run","start","--","--hostname","127.0.0.1","--port","3192"],{stdio:"inherit",detached:true});
const routes=["","/projetos","/curriculo",...["bevans","devproof","rm-control","marketplace-de-servicos","helpdesk-ti","face-recognition"].map(s=>"/projetos/"+s)];
await mkdir(dir,{recursive:true});let browser;const results=[];
try{
 for(let i=0;;i++){try{if((await fetch(base)).ok)break;}catch{}if(i===60)throw Error("Servidor indisponível");await delay(500);}
 browser=await chromium.launch();
 for(const width of [1440,390])for(const en of [false,true]){
  const context=await browser.newContext({viewport:{width,height:width===390?844:900},reducedMotion:"reduce",colorScheme:"light"});
  try{
   for(const route of routes){
    const page=await context.newPage(),path=(en?"/en":"")+route||"/",name=(en?"en":"pt")+"-"+(route.slice(1).replaceAll("/","-")||"home")+"-"+width;
    const errors=[];page.on("pageerror",error=>errors.push(error.message));
    const response=await page.goto(base+path,{waitUntil:"load"});await page.evaluate(()=>document.fonts.ready);
    await page.screenshot({path:dir+"/"+name+".jpg",type:"jpeg",quality:88,animations:"disabled"});
    await page.screenshot({path:dir+"/"+name+"-full.jpg",type:"jpeg",quality:80,fullPage:true,animations:"disabled"});
    const metrics=await page.evaluate(()=>({title:document.querySelector("h1")?.textContent,lang:document.documentElement.lang,overflow:document.documentElement.scrollWidth>innerWidth,images:[...document.querySelectorAll("main img")].map(i=>({alt:i.alt,src:i.getAttribute("src")}))}));
    if(route.startsWith("/projetos/")){
     try{const thumb=page.locator(".case-thumb");if(await thumb.count()>1){await thumb.nth(1).click();await page.locator(".case-zoom-trigger").click();await page.locator(".gallery-dialog[open]").waitFor();await page.locator(".gallery-dialog-header button").click();await page.locator(".gallery-dialog[open]").waitFor({state:"hidden"});}
     const details=page.locator("#detalhes>summary");if(await details.count()){await details.click();await details.scrollIntoViewIfNeeded();}}catch(error){errors.push("Interação: "+error.message);}
    }
    await page.evaluate(()=>scrollTo(0,document.documentElement.scrollHeight));results.push({path,width,status:response.status(),...metrics,errors});await page.close();
   }
  }finally{await context.close();}
 }
 for(const width of [1440,390]){
  const context=await browser.newContext({viewport:{width,height:width===390?844:900},recordVideo:{dir:dir+"/videos",size:{width,height:width===390?844:900}},reducedMotion:"no-preference"});
  const page=await context.newPage();await page.goto(base);await delay(800);
  const scroll=async()=>{await page.evaluate(()=>window.scrollBy({top:innerHeight*.8,behavior:"smooth"}));await delay(750);};
  await scroll();await scroll();await page.goto(base+"/projetos");await delay(700);
  for(const route of routes.filter(r=>r.startsWith("/projetos/"))){await page.goto(base+route);await delay(450);const thumb=page.locator(".case-thumb");if(await thumb.count()>1){await thumb.nth(1).click();await delay(350);}await scroll();await scroll();}
  await context.close();
 }
}finally{await writeFile(dir+"/metrics.json",JSON.stringify(results,null,2));await browser?.close();if(server)try{process.kill(-server.pid,"SIGTERM")}catch{}}
