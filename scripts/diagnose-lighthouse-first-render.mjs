import {execFileSync,spawn} from "node:child_process";
import {existsSync,mkdirSync,readFileSync,realpathSync,writeFileSync} from "node:fs";
import {createRequire} from "node:module";
import {join,delimiter} from "node:path";
import {pathToFileURL} from "node:url";
import {performance} from "node:perf_hooks";
import {chromium} from "@playwright/test";
const variant=process.argv[2],out=".first-render-diagnostics";
if(!["control","synthetic-render"].includes(variant))throw Error("Invalid diagnostic variant");
mkdirSync(out,{recursive:true});
const cli=process.env.PATH.split(delimiter).map(p=>join(p,"lhci")).find(p=>existsSync(p));
if(!cli)throw Error("LHCI package not found");
const entry=createRequire(realpathSync(cli)).resolve("lighthouse");
const {default:lighthouse}=await import(pathToFileURL(entry).href);
const {launch}=await import(pathToFileURL(createRequire(entry).resolve("chrome-launcher")).href);
const read=p=>{try{return readFileSync(p,"utf8").trim();}catch{return null;}};
const sample=()=>({at:Date.now(),cpu:read("/proc/stat")?.split("\n")[0],load:read("/proc/loadavg"),cpuPressure:read("/proc/pressure/cpu"),ioPressure:read("/proc/pressure/io"),memoryPressure:read("/proc/pressure/memory"),mem:read("/proc/meminfo")?.split("\n").filter(l=>/^(MemAvailable|SwapFree):/.test(l)),cgroupCPU:read("/sys/fs/cgroup/cpu.stat"),processes:execFileSync("ps",["-eo","pid,ppid,comm,pcpu,rss,stat","--sort=-pcpu"],{encoding:"utf8",timeout:3000}).trim().split("\n").slice(0,20)});
const telemetry=[],rows=[];let phase="startup",server;
const save=()=>writeFileSync(join(out,"telemetry.json"),JSON.stringify({variant,telemetry,rows},null,2)+"\n");
function record(){try{telemetry.push({phase,...sample()});}catch(error){telemetry.push({phase,error:String(error),at:Date.now()});}}
const flags=["--headless=new","--no-sandbox","--disable-dev-shm-usage"];
const chrome=()=>launch({chromePath:process.env.CHROME_PATH,chromeFlags:flags,logLevel:"silent"});
let timer;
try{
 record();timer=setInterval(record,1000);
 if(variant==="synthetic-render"){
  phase="synthetic-render";
  let browser,processChrome;
  try{
   const start=performance.now();processChrome=await chrome();
   browser=await chromium.connectOverCDP("http://127.0.0.1:"+processChrome.port);
   const page=browser.contexts()[0].pages()[0]||await browser.contexts()[0].newPage();
   const remote=[];page.on("request",r=>{if(/^https?:/.test(r.url()))remote.push(r.url());});
   const html='<!doctype html><meta charset=utf-8><style>body{font:16px system-ui;display:grid;grid-template-columns:repeat(8,1fr);gap:4px}article{border:1px solid #333;padding:6px}svg{width:100%;height:36px}p{margin:0}</style>'+Array.from({length:160},(_,i)=>'<article><svg viewBox="0 0 100 36"><path fill="none" stroke="#333" d="M0 30 Q25 '+(i%30)+' 50 18 T100 5"/></svg><p>Renderer sample '+i+'</p></article>').join("");
   const before=performance.now();await page.setContent(html,{waitUntil:"load"});
   const browserTiming=await page.evaluate(async()=>{const t=performance.now();await document.fonts.ready;let width=0;for(const el of document.querySelectorAll("article"))width+=el.getBoundingClientRect().width;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));return {elapsed:performance.now()-t,width};});
   if(remote.length)throw Error("Synthetic page performed HTTP requests");
   const result={launchMs:before-start,renderMs:performance.now()-before,browserTiming,remoteRequests:remote.length};
   writeFileSync(join(out,"synthetic.json"),JSON.stringify(result,null,2)+"\n");console.log("SYNTHETIC "+JSON.stringify(result));
  }finally{if(browser)await browser.close().catch(()=>{});if(processChrome)await processChrome.kill();}
 }
 phase="server-start";record();
 server=spawn("npm",["run","start","--","--hostname","127.0.0.1","--port","3191"],{detached:true,stdio:["ignore","pipe","pipe"]});
 let logs="";
 await new Promise((resolve,reject)=>{const deadline=setTimeout(()=>reject(Error("Server readiness timeout")),30000);server.stdout.on("data",chunk=>{logs+=chunk;if(/Ready/.test(logs)){clearTimeout(deadline);resolve();}});server.stderr.on("data",chunk=>{logs+=chunk;});server.once("error",error=>{clearTimeout(deadline);reject(error);});server.once("exit",code=>{clearTimeout(deadline);reject(Error("Server exited "+code));});});
 // No HTTP requests to the application before the first navigation.
 for(let i=1;i<=3;i++){
  phase="home-"+i+"-launch";record();let processChrome;
  try{
   processChrome=await chrome();phase="home-"+i+"-audit";record();
   const result=await lighthouse("http://127.0.0.1:3191/",{port:processChrome.port,output:"json",logLevel:"error"});
   if(!result?.lhr)throw Error("Missing report");
   const {lhr,artifacts}=result;const a=lhr.audits,m=a.metrics.details.items[0];
   writeFileSync(join(out,"home-"+i+".json"),JSON.stringify(lhr));
   for(const key of ["Trace","DevtoolsLog"])if(artifacts?.[key])writeFileSync(join(out,"home-"+i+"-"+key+".json"),JSON.stringify(artifacts[key]));
   const row={variant,i,performance:lhr.categories.performance.score,benchmark:lhr.environment.benchmarkIndex,lcp:a["largest-contentful-paint"].numericValue,tbt:a["total-blocking-time"].numericValue,observedLcp:m.observedLargestContentfulPaint,styleLayout:a["mainthread-work-breakdown"].details.items.find(x=>x.group==="styleLayout")?.duration,bytes:a.diagnostics.details.items[0].totalByteWeight,cls:a["cumulative-layout-shift"].numericValue};
   rows.push(row);console.log("FIRST_RENDER "+JSON.stringify(row));save();
   if(lhr.runtimeError)throw Error(JSON.stringify(lhr.runtimeError));
  }finally{if(processChrome)await processChrome.kill();}
 }
}finally{clearInterval(timer);if(server){try{process.kill(-server.pid,"SIGTERM");}catch{}}phase="finished";record();save();}
