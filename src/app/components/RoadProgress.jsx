"use client";
import {useEffect,useRef} from "react";
import {VanDrawing} from "./RoadArtwork";

const clamp=(n,min,max)=>Math.min(max,Math.max(min,n));
const ease=t=>t*t*(3-2*t);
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
  let frame=0,geometry,active=true,current=null,lastTime=0;
  function measure(){
   const h=hero.getBoundingClientRect(),end=footer.getBoundingClientRect();
   const mobile=window.matchMedia("(max-width:760px)").matches;
   const width=document.documentElement.clientWidth;
   const height=Math.max(1,end.bottom-h.top);
   el.style.width=width+"px";el.style.height=height+"px";
   svg.setAttribute("viewBox","0 0 "+width+" "+height);
   const origin=svg.getBoundingClientRect(),x0=origin.left,y0=origin.top;
   const m=landscape.getScreenCTM();if(!m)return;
   const scale=Math.hypot(m.a,m.b);
   edge.style.strokeWidth=(34*scale)+"px";road.style.strokeWidth=(24*scale)+"px";marking.style.strokeWidth=(2.2*scale)+"px";
   const len=landscape.getTotalLength();
   const points=Array.from({length:97},(_,i)=>{
    const p=landscape.getPointAtLength(len*i/96);
    const q=new DOMPoint(p.x,p.y).matrixTransform(m);
    return [q.x-x0,q.y-y0];
   });
   const [x,y]=points[96],prefix="M "+points.map(p=>p.join(" ")).join(" L ");
   track.setAttribute("d",prefix);
   const artLength=track.getTotalLength();
   const rail=h.left-x0-(mobile?25:38);
   const stopY=stops.map(stop=>stop.getBoundingClientRect().top-y0+66);
   const endY=Math.max(stopY[2]+1,end.bottom-y0-(mobile?46:70));
   const dx=x-rail;
   const baseline=Math.max(y+8,hero.querySelector(".route-hero-copy").getBoundingClientRect().bottom-y0+18);
   const turn=Math.min(stopY[0]-18,baseline+(mobile?30:65));
   const middle=rail+Math.max(8,dx*.24);
   const bend=" C "+(x-dx*.35)+" "+(y+1)+" "+(middle+dx*.2)+" "+baseline+" "+middle+" "+baseline+
    " C "+(rail+dx*.07)+" "+baseline+" "+rail+" "+(turn-12)+" "+rail+" "+turn+
    " C "+rail+" "+(turn+12)+" "+rail+" "+(stopY[0]-18)+" "+rail+" "+stopY[0];
   const tail=" L "+rail+" "+endY;
   const continuation="M "+(x+1)+" "+y+bend+tail;
   for(const path of [edge,road,marking])path.setAttribute("d",continuation);
   track.setAttribute("d",prefix+bend);
   const firstLength=track.getTotalLength();
   track.setAttribute("d",prefix+bend+tail);
   const limit=track.getTotalLength();
   const pageTop=h.top+window.scrollY;
   const maxScroll=Math.max(1,end.bottom+window.scrollY-window.innerHeight);
   const anchors=[{scroll:0,distance:artLength*.58}];
   for(let i=0;i<3;i++){
    const scroll=clamp(pageTop+stopY[i]+14-window.innerHeight*.43,0,maxScroll);
    const distance=firstLength+stopY[i]-stopY[0];
    if(scroll>anchors.at(-1).scroll&&scroll<maxScroll)anchors.push({scroll,distance,stop:String(i+1).padStart(2,"0")});
   }
   anchors.push({scroll:maxScroll,distance:limit,stop:"end"});
   geometry={artLength,limit,anchors};
   current=null;
   el.dataset.ready="true";el.dataset.mobile=String(mobile);
  }
  function targetAt(scroll){
   const {anchors}=geometry;
   for(let i=1;i<anchors.length;i++){
    const a=anchors[i-1],b=anchors[i];
    if(scroll<=b.scroll||i===anchors.length-1){
     const span=b.scroll-a.scroll;
     // Short dwell at each project, with continuous position and velocity.
     const lead=a.stop&&a.stop!=="end"?Math.min(22,span*.07):0;
     const trail=b.stop&&b.stop!=="end"?Math.min(22,span*.07):0;
     const t=clamp((scroll-a.scroll-lead)/Math.max(1,span-lead-trail),0,1);
     return {distance:a.distance+(b.distance-a.distance)*ease(t),stop:t===0?(a.stop||"hero"):t===1?(b.stop||"travel"):"travel"};
    }
   }
  }
  function update(now){
   frame=0;if(!active)return;
   if(!geometry)measure();
   if(!geometry)return;
   const {artLength,limit}=geometry;
   const reduced=media.matches;
   const target=reduced?{distance:artLength*.58,stop:"hero"}:targetAt(window.scrollY);
   const dt=lastTime?Math.min(64,Math.max(1,now-lastTime)):16;
   lastTime=now;
   if(current===null||reduced)current=target.distance;
   else current+=(target.distance-current)*(1-Math.exp(-dt/85));
   const settled=Math.abs(target.distance-current)<.35;
   if(settled)current=target.distance;
   const p=track.getPointAtLength(clamp(current,0,limit));
   const q=track.getPointAtLength(clamp(current+2,0,limit));
   const before=track.getPointAtLength(clamp(current-2,0,limit));
   // Face left on the engraving, then rotate continuously into the descent.
   const angle=Math.atan2(before.y-q.y,before.x-q.x)*180/Math.PI;
   van.style.setProperty("--van-x",p.x+"px");van.style.setProperty("--van-y",p.y+"px");
   van.style.setProperty("--van-angle",angle+"deg");van.style.setProperty("--van-flip","-1");
   van.dataset.position=settled?target.stop:"travel";
   if(!settled&&!reduced)schedule();
  }
  function schedule(){if(active&&!frame)frame=requestAnimationFrame(update);}
  function resize(){geometry=undefined;schedule();}
  const observer=new ResizeObserver(resize);
  [hero,main,footer,...stops].forEach(node=>observer.observe(node));
  window.addEventListener("scroll",schedule,{passive:true});
  window.addEventListener("resize",resize);
  media.addEventListener("change",schedule);
  document.fonts.ready.then(()=>{if(active)resize();});
  resize();
  return ()=>{active=false;observer.disconnect();window.removeEventListener("scroll",schedule);window.removeEventListener("resize",resize);media.removeEventListener("change",schedule);if(frame)cancelAnimationFrame(frame);};
 },[]);
 return <div className="route-progress" ref={ref} aria-hidden="true">
  <svg className="route-continuation" focusable="false" width="100%" height="100%" fill="none"><path data-road-edge="" /><path data-road-fill="" /><path data-road-marking="" /><path data-road-track="" stroke="none"/></svg>
  <VanDrawing className="route-van"/>
 </div>;
}
