// Readiness is independent of the site and is never an acceptance score.
export const limits = Object.freeze({benchmarkMin:1600, ratioMin:.8, launchMaxMs:2000, cpuBusyMaxPercent:80});
export function cpuBusyPercent(before,after){
  const ticks = value => typeof value==="string" ? value.trim().split(/\s+/).slice(1,9).map(Number) : [];
  const a=ticks(before),b=ticks(after);
  if(a.length!==8||b.length!==8||a.some((n,i)=>!Number.isFinite(n)||!Number.isFinite(b[i])||b[i]<n))return null;
  const d=b.map((n,i)=>n-a[i]),total=d.reduce((sum,n)=>sum+n,0);
  return total>0?100*(d[0]+d[1]+d[2]+d[5]+d[6])/total:null;
}
export function evaluateSample(row){
  const cpu=cpuBusyPercent(row.before?.cpu,row.after?.cpu),errors=[];
  if(row.error)errors.push(row.error);
  if(!Number.isFinite(row.benchmarkIndex)||row.benchmarkIndex<limits.benchmarkMin)errors.push("benchmark below "+limits.benchmarkMin);
  if(!Number.isFinite(row.launchMs)||row.launchMs>limits.launchMaxMs||row.launchMs<=0)errors.push("Chrome launch outside readiness limit");
  if(cpu===null||cpu>limits.cpuBusyMaxPercent)errors.push("CPU busy outside readiness limit");
  return {label:row.label,benchmarkIndex:row.benchmarkIndex??null,launchMs:row.launchMs??null,cpuBusyPercent:cpu,errors,passed:errors.length===0};
}
export function evaluateReadiness(rows){
  const labels=["readiness-1","readiness-2","readiness-3"];
  const errors=[];
  if(rows.length!==3||rows.some((row,i)=>row.label!==labels[i]))errors.push("Expected exactly three ordered readiness samples");
  const samples=rows.map(evaluateSample);
  const scores=samples.map(s=>s.benchmarkIndex);
  const ratio=scores.length===3&&scores.every(n=>Number.isFinite(n)&&n>0)?Math.min(...scores)/Math.max(...scores):null;
  if(ratio===null||ratio<limits.ratioMin)errors.push("Benchmark spread exceeds readiness limit");
  for(const s of samples)for(const error of s.errors)errors.push(s.label+": "+error);
  return {limits,samples,ratio,errors,passed:errors.length===0};
}
