import test from "node:test";
import assert from "node:assert/strict";
import {pressureTotal,pressurePercent,quietSample,ioPolicy} from "./lighthouse-io-readiness.mjs";
const psi=(some,full)=>"some avg10=0.00 avg60=0.00 avg300=0.00 total="+some+"\nfull avg10=0.00 avg60=0.00 avg300=0.00 total="+full;
test("quiet intervals pass without considering Lighthouse scores",()=>{assert.equal(quietSample(psi(100,50),psi(50100,20050),1000).passed,true);assert.equal(ioPolicy.quietSamples,5);});
test("observed first-navigation I/O pressure cannot pass the guard",()=>{assert.equal(quietSample(psi(36760322,34318746),psi(36928320,34482050),998).passed,false);});
test("missing, negative or reset counters fail closed",()=>{assert.equal(pressureTotal(null),null);assert.equal(pressurePercent(psi(10,10),psi(9,9),1000),null);assert.equal(quietSample(psi(10,10),"invalid",1000).passed,false);assert.equal(quietSample(psi(10,10),psi(10,10),0).passed,false);});
