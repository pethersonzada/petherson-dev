import {chromium} from "playwright";
import {mkdir,writeFile} from "node:fs/promises";
import assert from "node:assert/strict";
const base="http://127.0.0.1:3193",out="project-ux-evidence";
await mkdir(out,{recursive:true});const browser=await chromium.launch();
const metrics=[];
async function capture(page,locator,file){
 const element=page.locator(locator).first();await element.waitFor({state:"visible"});
 await element.scrollIntoViewIfNeeded();
 await element.locator("img:visible").evaluateAll(async imgs=>{await Promise.all(imgs.map(i=>i.decode().catch(()=>{})));});
 await page.evaluate(()=>document.fonts.ready);
 await element.screenshot({path:file,animations:"disabled"});
}
async function ready(page,path){
 await page.goto(base+path,{waitUntil:"load"});
 await page.evaluate(()=>document.fonts.ready);
 await page.locator("h1").waitFor();
}
function assertNoOverflow(page){return page.evaluate(()=>{if(document.documentElement.scrollWidth>innerWidth)throw Error("Document overflow "+location.pathname+" "+innerWidth);return {width:innerWidth,scrollWidth:document.documentElement.scrollWidth};});}
async function click(page,selector){await page.locator(selector).click();}
async function pause(page){await page.waitForTimeout(350);}
try{
 for(const locale of ["pt","en"])for(const theme of ["light","dark"])for(const width of [393,1440]){
  const prefix=locale==="en"?"/en":"",key=locale+"-"+theme+"-"+width,folder=out+"/"+key;await mkdir(folder,{recursive:true});
  const context=await browser.newContext({viewport:{width,height:width===393?844:1000},deviceScaleFactor:1,colorScheme:theme,reducedMotion:"no-preference",hasTouch:width===393,recordVideo:{dir:folder,size:{width,height:width===393?844:1000}}});
  let page,video;
  try{
   page=await context.newPage();video=page.video();
   await ready(page,prefix+"/projetos");const filter=page.locator(".case-filter"),search=filter.getByRole("searchbox");
   await search.fill("Java");await filter.locator(".identity-bevans").waitFor();assert.equal(await filter.locator(".editorial-catalog-card").count(),1);await capture(page,".case-filter",folder+"/01-search-java.png");await pause(page);
   await search.fill("Spring Boot");await filter.locator(".identity-bevans").waitFor();assert.equal(await filter.locator(".editorial-catalog-card").count(),1);await capture(page,".case-filter",folder+"/02-search-spring-boot.png");await pause(page);
   await search.fill("Java");await filter.getByRole("button",{name:"TypeScript",exact:true}).click();await filter.getByRole("button",{name:"Spring Boot",exact:true}).click();await capture(page,".case-filter",folder+"/03-combined-filters.png");
   await search.fill("inexistente");await capture(page,".case-filter",folder+"/04-empty.png");await filter.getByRole("button",{name:locale==="en"?"Show all projects":"Mostrar todos os projetos"}).click();assert.equal(await filter.locator(".editorial-catalog-card").count(),6);await capture(page,".editorial-search",folder+"/05-reset.png");
   metrics.push({key,route:"catalog",...await assertNoOverflow(page)});
   await ready(page,prefix+"/projetos/bevans");const gallery=page.locator("#telas"),thumbs=gallery.locator(".case-thumb");
   assert.equal(await thumbs.count(),12);await gallery.locator(".case-preview-stage>img").evaluate(i=>i.decode());
   await gallery.locator(".case-thumb-rail").scrollIntoViewIfNeeded();await page.waitForFunction(()=>[...document.querySelectorAll(".case-thumb img")].some(i=>!i.currentSrc.startsWith("data:")&&i.complete&&i.naturalWidth>0));
   await capture(page,"#telas",folder+"/06-gallery-dashboard.png");
   await thumbs.nth(2).click();await gallery.locator(".case-preview-stage>img").evaluate(i=>i.decode());await capture(page,"#telas",folder+"/07-gallery-navigation.png");await pause(page);
   await thumbs.nth(9).click();await gallery.locator(".case-preview-stage>img").evaluate(i=>i.decode());await gallery.locator(".case-caption summary").click();await capture(page,"#telas",folder+"/08-gallery-group.png");
   await gallery.locator(".case-zoom-trigger").click();await capture(page,".gallery-dialog",folder+"/09-zoom.png");await page.keyboard.press("ArrowLeft");await pause(page);await page.keyboard.press("Escape");
   await capture(page,"#codigo",folder+"/10-source-closed.png");await click(page,"#codigo .case-evidence summary");await capture(page,"#codigo",folder+"/11-evidence-open.png");
   await click(page,"#detalhes>summary");await page.locator("#arquitetura .architecture-controls button").first().waitFor();await page.locator("#arquitetura .architecture-controls button").nth(2).click();await capture(page,"#arquitetura",folder+"/12-architecture.png");
   const demo=page.locator("#demonstracao");
   const states=locale==="en"?["Validate identity","Confirm attendance","Start trip","Update location"]:["Validar identidade","Confirmar presença","Iniciar viagem","Atualizar localização"];
   for(let i=0;i<states.length;i++){await demo.getByRole("button",{name:states[i],exact:true}).click();await capture(page,"#laboratorio",folder+"/13-bevans-"+i+".png");await pause(page);}
   metrics.push({key,route:"bevans",...await assertNoOverflow(page)});
   await ready(page,prefix+"/projetos/helpdesk-ti");await click(page,"#detalhes>summary");const help=page.locator("#laboratorio");
   await help.getByRole("button",{name:locale==="en"?"Inventory unavailable":"Inventário indisponível"}).click();await capture(page,"#laboratorio",folder+"/14-helpdesk-outage.png");await pause(page);
   await help.getByRole("button",{name:locale==="en"?"Independent operation":"Operação independente"}).click();await capture(page,"#laboratorio",folder+"/15-helpdesk-independent.png");await pause(page);
   metrics.push({key,route:"helpdesk-ti",...await assertNoOverflow(page)});
   await ready(page,prefix+"/projetos/marketplace-de-servicos");await click(page,"#detalhes>summary");const market=page.locator("#laboratorio"),actions=locale==="en"?["Select provider","Send request","Book time","Confirm"]:["Selecionar prestador","Enviar solicitação","Reservar horário","Confirmar"];
   for(let i=0;i<actions.length;i++){await market.getByRole("button",{name:actions[i],exact:true}).click();if(i===0||i===2||i===3)await capture(page,"#laboratorio",folder+"/16-marketplace-"+i+".png");await pause(page);}
   metrics.push({key,route:"marketplace",...await assertNoOverflow(page)});
   for(const slug of ["devproof","rm-control","face-recognition"]){await ready(page,prefix+"/projetos/"+slug);await click(page,"#detalhes>summary");await page.locator("#arquitetura .architecture-controls button").last().click();await capture(page,"#arquitetura",folder+"/17-"+slug+"-architecture.png");metrics.push({key,route:slug,...await assertNoOverflow(page)});}
  }finally{await context.close();if(video)await video.saveAs(folder+"/interactions.webm");}
 }
}finally{await browser.close();await writeFile(out+"/metrics.json",JSON.stringify(metrics,null,2)+"\n");}
console.log("UX_EVIDENCE "+JSON.stringify({states:metrics.length,overflow:metrics.filter(m=>m.scrollWidth>m.width)}));
