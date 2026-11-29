import {test,expect} from "@playwright/test";
import {endpoints,simulate,curlFor,parseInput} from "../src/app/data/playground.mjs";
test("Contract fixtures have safe example URLs and deterministic output",()=>{
 for(const list of Object.values(endpoints))for(const e of list){const r=simulate(e,e.input,e.statuses[0]);expect(r.status).toBe(e.statuses[0]);expect(curlFor(e,e.input)).toContain("https://api.example.invalid");expect(r.simulatedMs).toBe(45);}
 expect(()=>parseInput("[]")).toThrow();expect(()=>parseInput("null")).toThrow();
});
