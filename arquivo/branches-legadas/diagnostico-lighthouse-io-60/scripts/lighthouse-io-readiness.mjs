// Independent environment readiness: never visit the application, change
// throttling, warm HTTP caches or examine an official Lighthouse score.
import {readFileSync} from "node:fs";
import {execFileSync} from "node:child_process";
import {performance} from "node:perf_hooks";
import {setTimeout as sleep} from "node:timers/promises";

export const ioPolicy=Object.freeze({maxPressurePercent:5,quietSamples:5,intervalMs:1000,timeoutMs:90000});
export function pressureTotal(text,kind="some"){
 if(typeof text!=="string")return null;
 const line=text.split("\n").find(s=>s.startsWith(kind+" "));
 const match=line?.match(/\btotal=(\d+)\b/);
 return match?Number(match[1]):null;
}
export function pressurePercent(previous,current,elapsedMs,kind="some"){
 const a=pressureTotal(previous,kind),b=pressureTotal(current,kind);
 if(a===null||b===null||b<a||!Number.isFinite(elapsedMs)||elapsedMs<=0)return null;
 return (b-a)/(elapsedMs*1000)*100;
}
export function quietSample(previous,current,elapsedMs){
 const some=pressurePercent(previous,current,elapsedMs),full=pressurePercent(previous,current,elapsedMs,"full");
 return {some,full,elapsedMs,passed:some!==null&&full!==null&&some<=ioPolicy.maxPressurePercent&&full<=ioPolicy.maxPressurePercent};
}
export async function waitForIOQuiet(onSample){
 const read=()=>readFileSync("/proc/pressure/io","utf8");
 const start=performance.now();
 // Finish writes left by npm/build/Chrome preparation. Does not read site
 // assets, start a server, clear caches or reuse any browser profile.
 execFileSync("sync",[],{timeout:60000});
 let previous=read(),last=performance.now(),consecutive=0;
 while(performance.now()-start<ioPolicy.timeoutMs){
  await sleep(ioPolicy.intervalMs);
  const now=performance.now(),current=read(),result=quietSample(previous,current,now-last);
  consecutive=result.passed?consecutive+1:0;
  onSample({...result,consecutive,raw:current});
  if(consecutive>=ioPolicy.quietSamples)return;
  previous=current;last=now;
 }
 throw Error("Runner I/O did not reach five consecutive quiet samples before collection");
}
