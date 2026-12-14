import {chromium} from "@playwright/test";
import {spawn} from "node:child_process";
import {mkdir,writeFile} from "node:fs/promises";
import {setTimeout as wait} from "node:timers/promises";
const base="http://127.0.0.1:3192",dir="home-evidence";
await mkdir(dir,{recursive:true});
const server=spawn("npm",["run","start","--","--hostname","127.0.0.1","--port","3192"],{stdio:"inherit",detached:true});
let browser;const results=[];
try{
 for(let i=0;;i++){try{if((await fetch(base)).ok)break;}catch{}if(i===90)throw Error("server unavailable");await wait(500);}
 browser=await chromium.launch();
 for(const width of [1440,390])for(const theme of ["light","dark"]){
 const height=width===390?844:900,context=await browser.newContext({viewport:{width,height},colorScheme:theme,recordVideo:{dir:dir+"/videos",size:{width,height}},reducedMotion:"no-preference"});
 try{
 const page=await context.newPage(),errors=[];page.on("pageerror",e=>errors.push(e.message));await page.goto(base);await page.evaluate(()=>document.fonts.ready);await wait(500);
 await page.screenshot({path:dir+"/home-"+width+"-"+theme+".png"});
 for(const scene of await page.locator(".studio-spread").all()){
 await scene.scrollIntoViewIfNeeded();await wait(400);await page.screenshot({path:dir+"/"+await scene.getAttribute("data-product")+"-"+width+"-"+theme+".png"});
 }
 await page.evaluate(()=>scrollTo(0,0));await wait(400);
 const end=await page.evaluate(()=>document.documentElement.scrollHeight-innerHeight);
 for(let y=0;y<end;y+=height*.45){await page.evaluate(y=>scrollTo({top:y,behavior:"smooth"}),y);await wait(450);}
 await page.evaluate(()=>scrollTo(0,document.documentElement.scrollHeight));await wait(400);
 results.push({width,theme,route:"/",overflow:await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),errors:[...errors]});
 if(theme==="light"){for(const route of ["/projetos","/projetos/bevans","/projetos/devproof","/projetos/rm-control","/projetos/marketplace-de-servicos","/projetos/helpdesk-ti","/projetos/face-recognition"]){await page.goto(base+route);await wait(400);await page.screenshot({path:dir+"/"+route.slice(1).replaceAll("/","-")+"-"+width+".png"});const limit=await page.evaluate(()=>document.documentElement.scrollHeight-innerHeight);for(let y=0;y<limit;y+=height*.7){await page.evaluate(y=>scrollTo({top:y,behavior:"smooth"}),y);await wait(350);}results.push({width,theme,route,overflow:await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),errors:[...errors]});}}
 }finally{await context.close();}
 }
}finally{await writeFile(dir+"/metrics.json",JSON.stringify(results,null,2));await browser?.close();try{process.kill(-server.pid,"SIGTERM")}catch{}}
