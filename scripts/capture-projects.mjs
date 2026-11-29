import {chromium} from "@playwright/test";
import {mkdir,readFile} from "node:fs/promises";
const output=".capture-output";
await mkdir(output,{recursive:true});
const browser=await chromium.launch();
const opts={viewport:{width:1280,height:850},deviceScaleFactor:1,colorScheme:"light"};
async function shot(page,name){
 await page.evaluate(()=>document.fonts.ready);
 await page.waitForTimeout(500);
 await page.screenshot({path:output+"/"+name+".jpg",type:"jpeg",quality:76,animations:"disabled"});
 const bytes=await readFile(output+"/"+name+".jpg");
 if(bytes.length<12000)throw new Error("Unexpectedly small capture "+name);
 console.log("CAPTURE "+name+" "+bytes.length);
}
try{
 const dev=await browser.newPage(opts);
 await dev.goto("https://devproof-six.vercel.app",{waitUntil:"networkidle",timeout:45000});
 await dev.getByRole("button",{name:"Experimentar sem GitHub"}).waitFor();
 await shot(dev,"devproof-home");
 await dev.getByRole("button",{name:"Experimentar sem GitHub"}).click();
 await dev.getByText("DEMONSTRAÇÃO FICTÍCIA",{exact:true}).waitFor();
 await shot(dev,"devproof-resume");
 await dev.close();
 const rm=await browser.newPage(opts);
 for(let i=0;i<60;i++){try{await rm.goto("http://127.0.0.1:4173",{waitUntil:"domcontentloaded"});break;}catch{if(i===59)throw Error("RM demo did not start");await new Promise(r=>setTimeout(r,1000));}}
 await rm.getByRole("heading",{name:"Visão geral"}).waitFor();
 await shot(rm,"rm-control-overview");
 await rm.getByRole("link",{name:"Importar dados"}).click();
 await rm.getByLabel("Cenário de importação").selectOption("list");
 await rm.getByRole("button",{name:"Analisar dados"}).click();
 await shot(rm,"rm-control-import");
 await rm.getByRole("button",{name:"Confirmar importação"}).click();
 await rm.getByText("1 chamado(s) salvo(s).").waitFor();
 await rm.getByRole("link",{name:"Chamados"}).click();
 await rm.getByRole("button",{name:"90001"}).waitFor();
 await shot(rm,"rm-control-tickets");
}finally{await browser.close();}
