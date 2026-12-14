import "./lighthouse-io-readiness.test.mjs";
import test from "node:test";
import assert from "node:assert/strict";
import {cpuBusyPercent,evaluateReadiness,evaluateSample} from "./lighthouse-runner-policy.mjs";
const sample=(label,benchmarkIndex=2400,launchMs=600,busy=40)=>({label,benchmarkIndex,launchMs,before:{cpu:"cpu 100 0 100 100 0 0 0 0"},after:{cpu:"cpu "+(100+busy)+" 0 100 "+(200-busy)+" 0 0 0 0"}});
const good=()=>[1,2,3].map(n=>sample("readiness-"+n));
test("stable runner passes all fixed probes",()=>assert.equal(evaluateReadiness(good()).passed,true));
test("historical individual failures and controlled contention fail readiness",()=>{
  for(const score of [1060,205,584.5,478.5]){const rows=good();rows[0].benchmarkIndex=score;assert.equal(evaluateReadiness(rows).passed,false);}
  assert.equal(evaluateSample(sample("controlled",2400,600,100)).passed,false);
});
test("slow startup and unstable throughput cannot pass",()=>{
  const rows=good();rows[0].launchMs=5778;assert.equal(evaluateReadiness(rows).passed,false);
  const unstable=good();unstable[0].benchmarkIndex=1700;assert.equal(evaluateReadiness(unstable).passed,false);
});
test("missing, reordered or invalid readings fail closed",()=>{
  assert.equal(evaluateReadiness(good().slice(1)).passed,false);
  assert.equal(evaluateReadiness(good().reverse()).passed,false);
  const rows=good();delete rows[0].after.cpu;assert.equal(evaluateReadiness(rows).passed,false);
  assert.equal(cpuBusyPercent("cpu 1 2","cpu 1 2"),null);
});
test("pre-collection policy is independent of official Lighthouse scores",()=>{
  const rows=good();rows[0].benchmarkIndex=1600;rows[1].benchmarkIndex=2000;rows[2].benchmarkIndex=2000;
  rows[0].launchMs=2000;rows[0].after.cpu="cpu 180 0 100 120 0 0 0 0";
  assert.equal(evaluateReadiness(rows).passed,true);
});
