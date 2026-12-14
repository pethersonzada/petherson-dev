import {chromium} from "@playwright/test";
import {mkdir,writeFile} from "node:fs/promises";
import {spawn} from "node:child_process";
import {setTimeout as delay} from "node:timers/promises";
const base=process.env.AUDIT_URL||"http://127.0.0.1:3192",dir=process.env.AUDIT_OUTPUT||"redesign-evidence";
const server=process.env.AUDIT_URL?null:spawn("npm",["run","start","--","--hostname","127.0.0.1","--port","3192"],{stdio:"inherit",detached:true});
const routes=["","/projetos","/curriculo",...["bevans","devproof","rm-control","marketplace-de-servicos","helpdesk-ti","face-recognition"].map(s=>"/projetos/"+s)];
await mkdir(dir,{recursive:true});let browser;const results=[];
try{
 for(let i=0;;i++){try{if((await fetch(base)).ok)break;}catch{}if(i===60)throw Error("Servidor indisponível");await delay(500);}
 browser=await chromium.launch();
 for(const scheme of ["light","dark"])for(const width of [1440,390])for(const en of [false,true]){
  const context=await browser.newContext({viewport:{width,height:width===390?844:900},reducedMotion:"reduce",colorScheme:scheme});
  try{
   for(const route of routes){
    const page=await context.newPage(),path=(en?"/en":"")+route||"/",name=(en?"en":"pt")+"-"+(route.slice(1).replaceAll("/","-")||"home")+"-"+width+"-"+scheme;
    const errors=[];page.on("pageerror",error=>errors.push(error.message));
    const response=await page.goto(base+path,{waitUntil:"load"});await page.evaluate(()=>document.fonts.ready);
    await page.evaluate(async()=>{const imgs=[...document.querySelectorAll("main img")].filter(n=>{const r=n.getBoundingClientRect();return r.top<innerHeight&&r.bottom>0});await Promise.allSettled(imgs.map(i=>i.decode()));});
    await page.screenshot({path:dir+"/"+name+".jpg",type:"jpeg",quality:88,animations:"disabled"});
    await page.evaluate(async()=>{const imgs=[...document.querySelectorAll("main img")].filter(i=>i.getClientRects().length&&i.offsetWidth>0);for(const i of imgs)i.loading="eager";await Promise.allSettled(imgs.map(i=>i.decode()));});
    await page.screenshot({path:dir+"/"+name+"-full.jpg",type:"jpeg",quality:80,fullPage:true,animations:"disabled"});
    const metrics=await page.evaluate(()=>({broken:[...document.querySelectorAll("main img")].filter(i=>i.getClientRects().length&&i.offsetWidth>0&&i.complete&&!i.naturalWidth).map(i=>i.src),title:document.querySelector("h1")?.textContent,lang:document.documentElement.lang,overflow:document.documentElement.scrollWidth>innerWidth,images:[...document.querySelectorAll("main img")].map(i=>({alt:i.alt,src:i.getAttribute("src")}))}));
    if(!route){
     const stations=page.locator(".territory-route button");
     for(let i=0;i<await stations.count();i++){
      await stations.nth(i).click();
      if(await stations.nth(i).getAttribute("aria-pressed")!=="true")errors.push("Estação não selecionada: "+i);
      await page.locator(".living-index-preview").scrollIntoViewIfNeeded();
      await page.evaluate(async()=>{await Promise.allSettled([...document.querySelectorAll(".living-index-preview img")].map(i=>i.decode()));});
      await page.screenshot({path:dir+"/"+name+"-station-"+i+".jpg",type:"jpeg",quality:88});
     }
    }
    if(!route&&width===390){await page.locator(".mobile-menu-toggle").click();await page.screenshot({path:dir+"/"+name+"-menu.jpg",type:"jpeg",quality:88});await page.keyboard.press("Escape");}
    if(route.startsWith("/projetos/")){
     try{const thumb=page.locator(".case-thumb");if(await thumb.count()>1){await thumb.nth(1).click();await page.locator(".case-zoom-trigger").click();await page.locator(".gallery-dialog[open]").waitFor();await page.locator(".gallery-dialog-header button").click();await page.locator(".gallery-dialog[open]").waitFor({state:"hidden"});}
     const walkthrough=page.locator(".walkthrough-controls button,.cinema-reel button");if(await walkthrough.count()>1){for(let i=0;i<await walkthrough.count();i++){await walkthrough.nth(i).click();if(await walkthrough.nth(i).getAttribute("aria-pressed")!=="true")throw Error("Etapa não mudou");await page.locator(".walkthrough-stage,.cinema-scene").scrollIntoViewIfNeeded();await page.evaluate(async()=>{await Promise.allSettled([...document.querySelectorAll(".walkthrough-stage img,.cinema-scene img")].map(i=>i.decode()));});await page.screenshot({path:dir+"/"+name+"-scene-"+i+".jpg",type:"jpeg",quality:88});}}
     const lab=page.locator(".product-interactive summary");if(await lab.count()){await lab.click();await page.locator(".product-interactive .system-action").first().waitFor();await page.locator(".product-interactive .system-action").first().click();}
     const details=page.locator("#detalhes>summary");if(await details.count()){await details.scrollIntoViewIfNeeded();await page.screenshot({path:dir+"/"+name+"-details.jpg",type:"jpeg",quality:88});await details.click();await details.scrollIntoViewIfNeeded();if(!(await page.locator("#detalhes").getAttribute("open")!==null))throw Error("Detalhes fechados");}}catch(error){errors.push("Interação: "+error.message);}
    }
    await page.evaluate(()=>scrollTo(0,document.documentElement.scrollHeight));results.push({path,width,scheme,status:response.status(),...metrics,errors});await page.close();
   }
  }finally{await context.close();}
 }
 if(process.env.AUDIT_VIDEO==="1")for(const width of [1440,390]){
  const context=await browser.newContext({viewport:{width,height:width===390?844:900},recordVideo:{dir:dir+"/videos",size:{width,height:width===390?844:900}},reducedMotion:"no-preference"});
  const page=await context.newPage();await page.goto(base);await delay(800);
  const stations=page.locator(".territory-route button");for(let i=0;i<await stations.count();i++){await stations.nth(i).click();await page.locator(".living-index-preview").scrollIntoViewIfNeeded();await delay(850);}
  const scroll=async()=>{await page.evaluate(()=>window.scrollBy({top:innerHeight*.8,behavior:"smooth"}));await delay(750);};
  await scroll();await scroll();await page.goto(base+"/projetos");await delay(700);
  for(const route of routes.filter(r=>r.startsWith("/projetos/"))){const link=page.locator(".showcase-link").filter({has:page.locator("[data-product=\""+route.split("/").at(-1)+"\"]")});if(await link.count()){await link.click();await page.waitForURL(url=>url.pathname.replace(/\/$/,"")===route);}else await page.goto(base+route);await delay(700);await scroll();await scroll();const walkthrough=page.locator(".walkthrough-controls button,.cinema-reel button");if(await walkthrough.count()>1){for(let i=0;i<await walkthrough.count();i++){await walkthrough.nth(i).click();await page.locator(".walkthrough-stage,.cinema-scene").scrollIntoViewIfNeeded();await delay(850);}}else await scroll();const thumb=page.locator(".case-thumb");if(await thumb.count()>1){await thumb.nth(1).click();await delay(350);}await page.locator(".case-breadcrumb").first().click();await page.waitForURL(url=>url.pathname.replace(/\/$/,"")==="/projetos");await delay(350); }
  await context.close();
 }
 if(results.some(r=>r.status!==200||r.overflow||r.errors.length||r.broken.length))throw Error("Falhas na auditoria: "+JSON.stringify(results.filter(r=>r.status!==200||r.overflow||r.errors.length||r.broken.length)));
}finally{await writeFile(dir+"/metrics.json",JSON.stringify(results,null,2));await browser?.close();if(server)try{process.kill(-server.pid,"SIGTERM")}catch{}}
