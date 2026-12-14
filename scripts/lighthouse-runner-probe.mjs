import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, realpathSync, writeFileSync } from "node:fs";
import { availableParallelism, cpus, totalmem, freemem } from "node:os";
import { createRequire } from "node:module";
import { dirname, join, delimiter } from "node:path";
import { pathToFileURL } from "node:url";
import { performance } from "node:perf_hooks";
import { Worker } from "node:worker_threads";
import { chromium } from "@playwright/test";
import { evaluateReadiness, evaluateSample } from "./lighthouse-runner-policy.mjs";
import {ioPolicy,waitForIOQuiet} from "./lighthouse-io-readiness.mjs";

const output = process.argv[2] || ".runner-diagnostics";
const mode = process.argv[3] || "diagnostic";
if(!["diagnostic","preflight"].includes(mode))throw new Error("Unknown probe mode");
mkdirSync(output, { recursive: true });
const read = path => { try { return readFileSync(path, "utf8").trim(); } catch { return null; } };
const command = (file, args) => { try { return execFileSync(file,args,{encoding:"utf8",timeout:5000}).trim(); } catch { return null; } };
const cli = process.env.PATH.split(delimiter).map(p=>join(p,"lhci")).find(p=>existsSync(p));
if (!cli) throw new Error("Execute through npm exec --package=@lhci/cli@0.15.1.");
const requireCLI = createRequire(realpathSync(cli));
const lighthouseEntry = requireCLI.resolve("lighthouse");
const requireLH = createRequire(lighthouseEntry);
const { pageFunctions } = await import(pathToFileURL(join(dirname(lighthouseEntry),"lib/page-functions.js")).href);
const { launch } = await import(pathToFileURL(requireLH.resolve("chrome-launcher")).href);
const chromePath = process.env.CHROME_PATH || command("which",["google-chrome"]);
if (!chromePath) throw new Error("Chrome unavailable");
const report = {
  mode, runner:process.env.RUNNER_NAME, image:process.env.ImageVersion,
  runId:process.env.GITHUB_RUN_ID, attempt:process.env.GITHUB_RUN_ATTEMPT,
  cpu:cpus()[0]?.model, logicalCPUs:availableParallelism(), memoryBytes:totalmem(),
  chromePath, chromeVersion:command(chromePath,["--version"]),
  lighthouseVersion:JSON.parse(read(join(dirname(lighthouseEntry),"../package.json"))).version,
  samples:[], errors:[]
};
const save = () => writeFileSync(join(output,"runner-probe.json"),JSON.stringify(report,null,2)+"\n");
const snapshot = () => ({
  at:new Date().toISOString(),
  cpu:read("/proc/stat")?.split("\n")[0], load:read("/proc/loadavg"),
  memory:read("/proc/meminfo")?.split("\n").filter(l=>/^(MemTotal|MemAvailable|SwapTotal|SwapFree):/.test(l)),
  freeBytes:freemem(), cpuPressure:read("/proc/pressure/cpu"),
  memoryPressure:read("/proc/pressure/memory"), ioPressure:read("/proc/pressure/io"),
  cpuCgroup:read("/sys/fs/cgroup/cpu.stat"), memoryEvents:read("/sys/fs/cgroup/memory.events"),
  topProcesses:command("ps",["-eo","pid,ppid,comm,pcpu,rss,stat","--sort=-pcpu"])?.split("\n").slice(0,16)
});
async function probe(label) {
  const row={label, before:snapshot(), samples:[]};
  report.samples.push(row); save();
  let chrome, browser, timer;
  try {
    const start=performance.now();
    timer=setInterval(()=>row.samples.push(snapshot()),1000);
    chrome=await launch({chromePath,chromeFlags:["--headless=new","--no-sandbox","--disable-dev-shm-usage"],logLevel:"silent"});
    browser=await chromium.connectOverCDP("http://127.0.0.1:"+chrome.port);
    const context=browser.contexts()[0];
    const page=context.pages()[0] || await context.newPage();
    row.chromeVersion=browser.version();
    await page.goto("about:blank");
    row.launchMs=Math.round(performance.now()-start);
    if(label==="startup"){
      // Exercise the cold Chrome font/layout/raster subsystem, not the site.
      // A fresh profile is destroyed afterwards; no HTTP request is made.
      const neutral="<!doctype html><meta charset=utf-8><style>body{font:18px system-ui,sans-serif;margin:24px}main{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}section{padding:20px;border:1px solid #777}h1{font:700 32px system-ui}p{line-height:1.6}</style><h1>Browser readiness</h1><main>"+Array.from({length:12},(_,i)=>"<section><h2>Sample "+i+"</h2><p>Independent rendering probe 0123456789</p></section>").join("")+"</main>";
      const renderStart=performance.now();
      await page.goto("data:text/html;charset=utf-8,"+encodeURIComponent(neutral));
      await page.evaluate(async()=>{await document.fonts.ready;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));});
      await page.screenshot({type:"png"});
      row.neutralRenderMs=Math.round(performance.now()-renderStart);
      await page.goto("about:blank");
    }
    const t=performance.now();
    row.benchmarkIndex=await page.evaluate(pageFunctions.computeBenchmarkIndex);
    row.benchmarkMs=Math.round(performance.now()-t);
    if (!Number.isFinite(row.benchmarkIndex) || row.benchmarkIndex<=0) throw new Error("Invalid benchmark");
    console.log(JSON.stringify({label,benchmarkIndex:row.benchmarkIndex,launchMs:row.launchMs,benchmarkMs:row.benchmarkMs}));
  } catch(error) { row.error=String(error); throw error; }
  finally {
    clearInterval(timer);
    if(browser) await browser.close().catch(()=>{});
    if(chrome) await chrome.kill();
    row.after=snapshot(); save();
  }
}
async function withContention(action) {
  const workers=[];
  try {
    const count=Math.min(16,availableParallelism()*2);
    report.contentionWorkers=count; save();
    for(let i=0;i<count;i++) workers.push(new Worker(`
      const {parentPort}=require("node:worker_threads");
      parentPort.postMessage("ready");
      let x=0;
      for(;;){for(let i=0;i<100000;i++)x=(x+i)%1000003;}
    `,{eval:true}));
    await Promise.all(workers.map(w=>new Promise((resolve,reject)=>{w.once("message",resolve);w.once("error",reject);})));
    await action();
  } finally { await Promise.all(workers.map(w=>w.terminate())); }
}
try {
  await probe("startup");
  for(let i=1;i<=3;i++) await probe("readiness-"+i);
  report.readiness=evaluateReadiness(report.samples.filter(row=>row.label.startsWith("readiness-")));
  console.log("RUNNER_READINESS "+JSON.stringify(report.readiness));
  save();
  if(mode==="diagnostic"){
    await withContention(()=>probe("controlled-cpu-contention"));
    await probe("recovery");
    report.controlledContention=evaluateSample(report.samples.find(row=>row.label==="controlled-cpu-contention"));
    report.recovery=evaluateSample(report.samples.find(row=>row.label==="recovery"));
    console.log("CONTROLLED_CONTENTION "+JSON.stringify(report.controlledContention));
    console.log("RECOVERY "+JSON.stringify(report.recovery));
    if(!report.readiness.passed||report.controlledContention.passed||!report.recovery.passed)throw new Error("Diagnostic experiment did not demonstrate readiness discrimination");
  }else if(report.readiness.passed){
    report.ioReadiness={policy:ioPolicy,samples:[],passed:false};save();
    await waitForIOQuiet(sample=>{report.ioReadiness.samples.push(sample);save();});
    report.ioReadiness.passed=true;save();
    console.log("IO_READINESS "+JSON.stringify(report.ioReadiness));
  }else if(!report.readiness.passed){
    console.error("Runner not ready; official collection must not start. "+report.readiness.errors.join("; "));
    process.exitCode=1;
  }
} catch(error){report.errors.push(String(error));process.exitCode=1;}
finally{save();}
