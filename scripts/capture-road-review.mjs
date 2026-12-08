import {chromium} from "playwright";
import {mkdir,writeFile} from "node:fs/promises";
const dir=process.env.VISUAL_DIR,base="http://127.0.0.1:3193";
const browser=await chromium.launch({headless:true});
const results=[];
try{
 for(const width of [360,393,768,1366,1440])for(const lang of ["pt","en"])for(const theme of ["light","dark"]){
  const viewport={width,height:768},folder=dir+"/"+width+"-"+lang+"-"+theme;
  await mkdir(folder,{recursive:true});
  const ctx=await browser.newContext({viewport,deviceScaleFactor:2,colorScheme:theme,reducedMotion:"no-preference"});
  try{
   const page=await ctx.newPage();await page.goto(base+(lang==="en"?"/en":"/"));await page.evaluate(()=>document.fonts.ready);
   const road=page.locator(".route-progress"),van=page.locator(".route-van");
   if(width<760){
    await road.waitFor({state:"hidden"});await page.locator(".route-channel").waitFor({state:"hidden"});await page.locator(".road-landscape").waitFor({state:"visible"});
    await page.screenshot({path:folder+"/01-hero.png",animations:"disabled"});
    await page.evaluate(()=>scrollTo(0,document.documentElement.scrollHeight));
    await page.screenshot({path:folder+"/08-footer.png",animations:"disabled"});
    const layout=await page.evaluate(()=>({overflow:document.documentElement.scrollWidth>innerWidth,roadHidden:getComputedStyle(document.querySelector(".route-progress")).display==="none",mainWidth:document.querySelector("main").getBoundingClientRect().width}));
    if(layout.overflow||!layout.roadHidden||layout.mainWidth<width-32)throw Error("Mobile layout invalid");
    results.push({width,lang,theme,...layout});continue;
   }
   await road.waitFor({state:"attached"});await page.waitForFunction(()=>document.querySelector(".route-progress")?.dataset.ready==="true",{timeout:30000});
   const snapshot=async name=>page.screenshot({path:folder+"/"+name+".png",animations:"disabled"});
   const crop=async(name,x,y,w,h)=>{
    w=Math.min(width,w);h=Math.min(768,h);
    await page.screenshot({path:folder+"/"+name+".png",animations:"disabled",clip:{x:Math.round(Math.max(0,Math.min(width-w,x-w/2))),y:Math.round(Math.max(0,Math.min(768-h,y-h/2))),width:w,height:h}});
   };
   const settle=async fraction=>{
    await page.evaluate(f=>scrollTo(0,(document.documentElement.scrollHeight-innerHeight)*f),fraction);
    await page.waitForFunction(()=>{const n=document.querySelector(".route-van");return n?.dataset.settled==="true"&&Math.abs(Number(n.dataset.scroll)-scrollY)<1;},{timeout:15000});
   };
   await settle(0);
   const top=await page.evaluate(()=>{
    const track=document.querySelector("[data-road-track]"),art=document.querySelector("[data-landscape-road]"),edge=document.querySelector("[data-road-edge]"),len=track.getTotalLength();
    const pos=(p,n)=>{const q=new DOMPoint(p.x,p.y).matrixTransform(n.getScreenCTM());return {x:q.x,y:q.y}};
    const seam=pos(art.getPointAtLength(art.getTotalLength()),art);
    const samples=Array.from({length:1001},(_,i)=>({d:len*i/1000,...pos(track.getPointAtLength(len*i/1000),track)}));
    const join=samples.reduce((a,b)=>Math.hypot(b.x-seam.x,b.y-seam.y)<Math.hypot(a.x-seam.x,a.y-seam.y)?b:a);
    const rail=Math.min(...samples.map(p=>p.x));
    const approach=samples.filter(p=>p.d>=join.d&&p.y<innerHeight&&p.x>=rail);
    const closest=x=>approach.length?approach.reduce((a,b)=>Math.abs(b.x-x)<Math.abs(a.x-x)?b:a):join;
    const horizontal=closest((seam.x+rail)/2),curve=closest(rail+Math.min(14,(seam.x-rail)/5));
    const contact=document.querySelector(".route-profile-links")?.getBoundingClientRect(),divider=document.querySelector(".route-index")?.getBoundingClientRect(),title=document.querySelector("#flagship-title")?.getBoundingClientRect(),vb=document.querySelector(".route-van").getBoundingClientRect(),stroke=Number(edge.dataset.roadWidth)||parseFloat(getComputedStyle(edge).strokeWidth);
    return {seam,horizontal,curve,rail,length:len,stroke,vanWidth:vb.width,vanHeight:vb.height,van:{x:vb.x+vb.width/2,y:vb.y+vb.height/2},clearanceContact:contact?horizontal.y-stroke/2-contact.bottom:null,clearanceDivider:divider?divider.top-horizontal.y-stroke/2:null,titleBottom:title?.bottom,overflow:document.documentElement.scrollWidth>innerWidth,theme:document.documentElement.dataset.theme??null};
   });
   await snapshot("01-hero");
   await crop("02-juncao",top.seam.x,top.seam.y,180,112);
   await crop("03-horizontal",top.horizontal.x,top.horizontal.y,220,128);
   await crop("04-curva",top.curve.x,top.curve.y,160,160);
   await crop("05-van-inicio",top.van.x,top.van.y,140,100);
   const engraving=await page.locator(".road-landscape").boundingBox();
   if(engraving)await crop("12-borda-direita",width-65,engraving.y+engraving.height/2,150,Math.ceil(engraving.height+12));
   // Capture the vehicle itself on the straight and at the bend; the older
   // static crops show the road but cannot prove the vehicle's orientation.
   const travel={};
   if(await van.evaluate(n=>Number.isFinite(Number(n.dataset.distance)))){
    const captureAt=async(name,target)=>{
     let lo=0,hi=1;
     for(let i=0;i<13;i++){const f=(lo+hi)/2;await settle(f);const d=await van.evaluate(n=>Number(n.dataset.distance));if(d<target)lo=f;else hi=f;}
     const box=await van.boundingBox();
     if(box)await crop(name,box.x+box.width/2,box.y+box.height/2,160,140);
     return van.evaluate(n=>{const track=document.querySelector("[data-road-track]"),d=Number(n.dataset.distance),a=track.getPointAtLength(Math.max(0,d-1)),b=track.getPointAtLength(Math.min(track.getTotalLength(),d+1)),m=(n.querySelector("[data-van-body]")||n).getScreenCTM(),dx=b.x-a.x,dy=b.y-a.y,h=Math.hypot(dx,dy)||1;return {distance:d,scroll:scrollY,forwardDot:(m.a*dx+m.b*dy)/(Math.hypot(m.a,m.b)*h),wheelsDot:(m.c*dy-m.d*dx)/(Math.hypot(m.c,m.d)*h)};});
    };
    travel.horizontal=await captureAt("10-van-horizontal",top.horizontal.d);
    travel.curve=await captureAt("11-van-curva",top.curve.d);
   }
   await settle(.5);
   const middle=await van.boundingBox();await snapshot("06-canal");if(middle)await crop("07-van-canal",middle.x+middle.width/2,middle.y+middle.height/2,140,180);
   await settle(.75);
   const descent=await van.boundingBox();if(descent)await crop("13-van-descida",descent.x+descent.width/2,descent.y+descent.height/2,140,180);
   await settle(1);
   const end=await van.boundingBox();await snapshot("08-footer");if(end)await crop("09-chegada",end.x+end.width/2,end.y+end.height/2,160,180);
   results.push({width,lang,theme,...top,travel});
  }catch(error){results.push({width,lang,theme,error:String(error)});}
  finally{await ctx.close();}
 }
}finally{await writeFile(dir+"/metrics.json",JSON.stringify(results,null,2));await browser.close();}
if(results.some(r=>r.error))process.exitCode=1;
