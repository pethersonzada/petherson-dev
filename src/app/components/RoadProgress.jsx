"use client";
import {useEffect,useRef} from "react";
import {VanDrawing} from "./RoadArtwork";

const clamp=(n,min,max)=>Math.min(max,Math.max(min,n));
export default function RoadProgress(){
 const ref=useRef(null);
 useEffect(()=>{
  const el=ref.current,hero=el?.closest(".rota-home");
  const landscape=hero?.querySelector("[data-landscape-road]");
  const main=hero?.closest("main"),footer=document.querySelector("body > footer");
  const stops=Array.from(document.querySelectorAll("[data-route-stop]"));
  if(!el||!landscape||!main||!footer||stops.length!==3)return;
  const svg=el.querySelector("svg.route-continuation");
  const edge=svg.querySelector("[data-road-edge]");
  const road=svg.querySelector("[data-road-fill]");
  const marking=svg.querySelector("[data-road-marking]");
  const track=svg.querySelector("[data-road-track]");
  const van=el.querySelector(".route-van");
  const media=window.matchMedia("(prefers-reduced-motion: reduce)");
  let frame=0,geometry,active=true,current=null,lastTime=0,previousRange=null,landscapePoints=null,initialFrame=0,idle=0,timer=0,started=false,previousGeometry=null,previousSignature="";
  function measure(){
   const h=hero.getBoundingClientRect(),end=footer.getBoundingClientRect();
   const mobile=window.matchMedia("(max-width:760px)").matches;
   const width=document.documentElement.clientWidth;
   const height=Math.max(1,end.bottom-h.top);
   const origin=svg.getBoundingClientRect(),x0=origin.left,y0=origin.top;
   const m=landscape.getScreenCTM();if(!m)return;
   const rail=h.left-x0-(mobile?25:38);
   const stopY=stops.map(stop=>stop.getBoundingClientRect().top-y0+66);
   const copyBottom=hero.querySelector(".route-hero-copy").getBoundingClientRect().bottom-y0;
   const bandBottom=hero.getBoundingClientRect().bottom-y0;
   const endY=Math.max(stopY[2]+1,end.bottom-y0-(mobile?46:70));
   const maxScroll=Math.max(1,document.documentElement.scrollHeight-window.innerHeight);
   const signature=[width,height,mobile,m.a,m.b,m.c,m.d,m.e-x0,m.f-y0,rail,...stopY,endY,copyBottom,bandBottom,maxScroll,window.innerHeight].map(v=>typeof v==="number"?v.toFixed(3):v).join("|");
   if(previousGeometry&&signature===previousSignature){geometry=previousGeometry;return;}
   el.style.width=width+"px";el.style.height=height+"px";
   svg.setAttribute("viewBox","0 0 "+width+" "+height);
   // Match the original tapered road at the engraving endpoint (0, 280).
   const scale=Math.hypot(m.a,m.b),halfWidth=17*scale;
   edge.style.strokeWidth=(34*scale)+"px";road.style.strokeWidth=(24*scale)+"px";marking.style.strokeWidth=(2.2*scale)+"px";
   marking.style.strokeDasharray=(12*scale)+" "+(10*scale);
   if(!landscapePoints){
    const len=landscape.getTotalLength();
    landscapePoints=Array.from({length:49},(_,i)=>landscape.getPointAtLength(len*i/48));
   }
   const points=landscapePoints.map(p=>{
    const q=new DOMPoint(p.x,p.y).matrixTransform(m);
    return [q.x-x0,q.y-y0];
   });
   const [x,y]=points.at(-1),prefix="M "+points.map(p=>p.join(" ")).join(" L ");
   const artLength=points.reduce((sum,p,i)=>i?sum+Math.hypot(p[0]-points[i-1][0],p[1]-points[i-1][1]):sum,0);
   const dx=Math.max(0,x-rail);
   // The original three-layer road joins the engraving at its real endpoint.
   // First reach a safe baseline beside the artwork, then cross beneath the copy.
   const baseline=Math.min(bandBottom-halfWidth-5,Math.max(y,copyBottom+halfWidth+5));
   const middle=rail+Math.min(dx*.24,Math.max(12,dx*.12));
   const visible=" C "+x+" "+baseline+" "+(middle+dx*.2)+" "+baseline+" "+middle+" "+baseline+
    " L "+rail+" "+baseline;
   const turn=Math.min(stopY[0]-18,baseline+20);
   const bend=visible+" C "+rail+" "+(baseline+6)+" "+rail+" "+(turn-6)+" "+rail+" "+turn+
    " C "+rail+" "+(turn+12)+" "+rail+" "+(stopY[0]-18)+" "+rail+" "+stopY[0];
   const tail=" L "+rail+" "+endY;
   // Keep the remaining scroll motion path unpainted; no road crosses the heading.
   const continuation="M "+x+" "+y+visible;
   for(const path of [edge,road,marking])path.setAttribute("d",continuation);
   track.setAttribute("d",prefix+bend);
   const firstLength=track.getTotalLength();
   track.setAttribute("d",prefix+bend+tail);
   const limit=firstLength+Math.abs(endY-stopY[0]);
   const start=artLength*.58;
   const range=limit-start;
   const marks=stopY.map(y=>firstLength+y-stopY[0]);
   const pageTop=y0+window.scrollY;
   const entryY=stopY[0];
   const finalY=endY;
   const startY=track.getPointAtLength(start).y;
   const entryScroll=clamp(pageTop+entryY-window.innerHeight*.48,1,Math.max(1,maxScroll-1));
   // Reflow preserves the van's relative progress rather than snapping it.
   if(current!==null&&previousRange&&previousRange.range>0){
    current=start+clamp((current-previousRange.start)/previousRange.range,0,1)*range;
   }
   previousRange={start,range};
   geometry={start,range,limit,maxScroll,marks,firstLength,entryY,finalY,entryScroll,startY};
   previousGeometry=geometry;previousSignature=signature;
   el.dataset.ready="true";el.dataset.mobile=String(mobile);
  }
  // Invert the centreline's vertical coordinate. On the straight margin
  // this is exact; only the engraving and connecting bend need a search.
  function distanceAtY(y){
   const {start,limit,firstLength,entryY,startY}=geometry;
   if(y>=entryY)return clamp(firstLength+y-entryY,start,limit);
   if(y<=startY)return start;
   let lo=start,hi=firstLength;
   for(let i=0;i<18;i++){
    const mid=(lo+hi)/2;
    if(track.getPointAtLength(mid).y<y)lo=mid;else hi=mid;
   }
   return (lo+hi)/2;
  }
  function update(now){
   frame=0;if(!active)return;
   if(!geometry)measure();
   if(!geometry)return;
   const {start,limit,marks,firstLength,entryScroll,entryY,finalY}=geometry;
   // Scroll extent can change after late image/font layout or browser rounding.
   const maxScroll=Math.max(1,document.documentElement.scrollHeight-window.innerHeight);
   const reduced=media.matches;
   const scroll=window.scrollY>=maxScroll-1?maxScroll:clamp(window.scrollY,0,maxScroll);
   const progress=reduced?0:scroll/maxScroll;
   // The curve occupies its own initial scroll interval. Once on the
   // margin, map scroll to vertical position, not total arc length.
   let target=start;
   if(!reduced){
    if(scroll<=entryScroll)target=start+(firstLength-start)*scroll/entryScroll;
    else{
     const t=clamp((scroll-entryScroll)/Math.max(1,maxScroll-entryScroll),0,1);
     target=t===1?limit:distanceAtY(entryY+(finalY-entryY)*t);
    }
   }
   const dt=lastTime?Math.min(64,Math.max(1,now-lastTime)):16;
   lastTime=now;
   if(current===null||reduced)current=target;
   else current+=(target-current)*(1-Math.exp(-dt/95));
   if(!reduced){
    const top=svg.getBoundingClientRect().top;
    const padding=Math.min(42,window.innerHeight*.12);
    // Avoid expensive curve searches for points already inside the viewport.
    const minY=padding-top,maxY=window.innerHeight-padding-top;
    const currentY=track.getPointAtLength(clamp(current,0,limit)).y;
    const targetY=current===target?currentY:track.getPointAtLength(clamp(target,0,limit)).y;
    const lo=currentY<minY||targetY<minY?distanceAtY(minY):start;
    const hi=currentY>maxY||targetY>maxY?distanceAtY(maxY):limit;
    // Keep both the target and the eased position in the visible window.
    // A fast wheel gesture must never leave the van several screens behind.
    target=clamp(target,lo,Math.max(lo,hi));
    current=clamp(current,lo,Math.max(lo,hi));
   }
   const settled=Math.abs(target-current)<.35;
   if(settled)current=target;
   const p=track.getPointAtLength(clamp(current,0,limit));
   const q=track.getPointAtLength(clamp(current+2,0,limit));
   const before=track.getPointAtLength(clamp(current-2,0,limit));
   // Face left on the engraving, then rotate continuously into the descent.
   const angle=Math.atan2(before.y-q.y,before.x-q.x)*180/Math.PI;
   van.style.setProperty("--van-x",p.x+"px");van.style.setProperty("--van-y",p.y+"px");
   van.style.setProperty("--van-angle",angle+"deg");van.style.setProperty("--van-flip","-1");
   const stop=marks.findIndex(mark=>Math.abs(mark-current)<3);
   van.dataset.position=reduced||settled&&progress===0?"hero":settled&&progress===1?"end":stop>=0?String(stop+1).padStart(2,"0"):"travel";
   van.dataset.distance=String(current);
   van.dataset.settled=String(settled);
   van.dataset.scroll=String(window.scrollY);
   if(!settled&&!reduced)schedule();
  }
  function schedule(){if(active&&started&&!frame)frame=requestAnimationFrame(update); }
  function resize(){geometry=undefined;schedule();}
  const observer=new ResizeObserver(resize);
  [hero,main,footer,...stops].forEach(node=>observer.observe(node));
  window.addEventListener("scroll",onScroll,{passive:true});
  window.addEventListener("resize",resize);
  media.addEventListener("change",schedule);
  document.fonts.ready.then(()=>{if(active)resize();});
  // Decorative geometry runs when the browser has capacity, or immediately on user scroll.
  function start(){if(!active||started)return;started=true;clearTimeout(timer);if(idle&&window.cancelIdleCallback)window.cancelIdleCallback(idle);resize();}
  function onScroll(){if(!started)start();else schedule();}
  function afterLoad(){if(!active||started)return;initialFrame=requestAnimationFrame(()=>{if(!active||started)return;if(window.requestIdleCallback)idle=window.requestIdleCallback(start,{timeout:1500});else timer=window.setTimeout(start,1500);});}
  if(document.readyState==="complete")afterLoad();else window.addEventListener("load",afterLoad,{once:true});
  return ()=>{active=false;cancelAnimationFrame(initialFrame);clearTimeout(timer);if(idle&&window.cancelIdleCallback)window.cancelIdleCallback(idle);window.removeEventListener("load",afterLoad);observer.disconnect();window.removeEventListener("scroll",onScroll);window.removeEventListener("resize",resize);media.removeEventListener("change",schedule);if(frame)cancelAnimationFrame(frame);};
 },[]);
 return <div className="route-progress" ref={ref} aria-hidden="true">
  <svg className="route-continuation" focusable="false" width="100%" height="100%" fill="none"><path data-road-edge="" /><path data-road-fill="" /><path data-road-marking="" /><path data-road-track="" stroke="none"/></svg>
  <VanDrawing className="route-van"/>
 </div>;
}
