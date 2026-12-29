import {existsSync,mkdirSync,realpathSync,writeFileSync} from "node:fs";
import {createRequire} from "node:module";
import {join,delimiter} from "node:path";
import {pathToFileURL} from "node:url";
const out=".lcp-experiment";
mkdirSync(out,{recursive:true});
const cli=process.env.PATH.split(delimiter).map(p=>join(p,"lhci")).find(p=>existsSync(p));
if(!cli)throw Error("Run with npm exec --package=@lhci/cli@0.15.1");
const requireCLI=createRequire(realpathSync(cli)),entry=requireCLI.resolve("lighthouse");
const {default:lighthouse}=await import(pathToFileURL(entry).href);
const {launch}=await import(pathToFileURL(createRequire(entry).resolve("chrome-launcher")).href);
const rows=[];
const save=()=>writeFileSync(join(out,"summary.json"),JSON.stringify(rows,null,2)+"\n");
for(let round=1;round<=3;round++){
 for(const locale of ["pt","en"]){
  for(const variant of round%2?["baseline","candidate"]:["candidate","baseline"]){
   const name=variant+"-"+locale+"-"+round,port=variant==="baseline"?3192:3193;
   const url="http://127.0.0.1:"+port+(locale==="en"?"/en":"")+"/projetos/bevans";
   let chrome;
   try{
    chrome=await launch({chromePath:process.env.CHROME_PATH,chromeFlags:["--headless=new","--no-sandbox","--disable-dev-shm-usage"],logLevel:"silent"});
    const result=await lighthouse(url,{port:chrome.port,output:"json",logLevel:"error"});
    if(!result?.lhr)throw Error("Missing Lighthouse report");
    const {lhr,artifacts}=result;
    writeFileSync(join(out,name+".json"),JSON.stringify(lhr));
    for(const key of ["Trace","Traces","DevtoolsLog","DevtoolsLogs"]){if(artifacts?.[key])writeFileSync(join(out,name+"-"+key+".json"),JSON.stringify(artifacts[key]));}
    const audits=lhr.audits,element=audits["largest-contentful-paint-element"]?.details?.items;
    const row={name,variant,locale,round,benchmark:lhr.environment.benchmarkIndex,score:lhr.categories.performance.score,lcp:audits["largest-contentful-paint"].numericValue,tbt:audits["total-blocking-time"].numericValue,cls:audits["cumulative-layout-shift"].numericValue,phases:element?.[1]?.items,element:element?.[0]?.items?.[0]?.node?.selector,requests:audits["network-requests"].details.items.filter(x=>x.resourceType==="Image").map(x=>({url:x.url,bytes:x.transferSize,priority:x.priority})),settings:lhr.configSettings,artifactKeys:Object.keys(artifacts??{})};
    rows.push(row);save();console.log(JSON.stringify({name,score:row.score,lcp:row.lcp,tbt:row.tbt,cls:row.cls,benchmark:row.benchmark,imageRequests:row.requests.length,phases:row.phases}));
    if(lhr.runtimeError)throw Error(JSON.stringify(lhr.runtimeError));
   }finally{if(chrome)await chrome.kill();}
  }
 }
}
const median=xs=>[...xs].sort((a,b)=>a-b)[1];
const summary=["pt","en"].map(locale=>{const before=rows.filter(r=>r.locale===locale&&r.variant==="baseline"),after=rows.filter(r=>r.locale===locale&&r.variant==="candidate");return {locale,beforeLcp:median(before.map(r=>r.lcp)),afterLcp:median(after.map(r=>r.lcp)),beforeScores:before.map(r=>r.score),afterScores:after.map(r=>r.score),beforeImageRequests:before.map(r=>r.requests.length),afterImageRequests:after.map(r=>r.requests.length)};});
console.log("EXPERIMENT "+JSON.stringify(summary));
writeFileSync(join(out,"comparison.json"),JSON.stringify(summary,null,2)+"\n");
