"use client";
import {useEffect,useRef} from "react";
import {VanDrawing} from "./RoadArtwork";

const clamp=(n,min,max)=>Math.min(max,Math.max(min,n));
const ease=t=>t*t*(3-2*t);
export default function RoadProgress(){
 const ref=useRef(null);
 useEffect(()=>{
  const el=ref.current;
  const hero=document.querySelector(".rota-home");
  const landscape=hero?.querySelector("[data-landscape-road]");
  const stops=Array.from(document.querySelectorAll("[data-route-stop]"));
  if(!el||!landscape||stops.length!==3)return;
  const svg=el.querySelector("svg.route-continuation");
  const edge=svg.querySelector("[data-road-edge]");
  const road=svg.querySelector("[data-road-fill]");
  const marking=svg.querySelector("[data-road-marking]");
  const track=svg.querySelector("[data-road-track]");
  const van=el.querySelector(".route-van");
  const media=window.matchMedia("(prefers-reduced-motion: reduce)");
  let frame=0,geometry;
  function measure(){
   const h=hero.getBoundingClientRect(),first=stops[0].getBoundingClientRect(),last=stops[2].getBoundingClientRect();
   const mobile=window.matchMedia("(max-width:760px)").matches;
   const gutter=mobile?16:26;
   const requestedX=first.left-gutter*2,requestedY=h.top;
   const width=Math.max(1,h.right-requestedX),height=Math.max(1,last.bottom-requestedY+8);
   el.style.left=(-gutter*2)+"px";
   el.style.top=(requestedY-first.top)+"px";
   el.style.width=width+"px";el.style.height=height+"px";
   svg.setAttribute("viewBox","0 0 "+width+" "+height);
   const origin=svg.getBoundingClientRect(),x0=origin.left,y0=origin.top;
   const m=landscape.getScreenCTM();if(!m)return;
   const len=landscape.getTotalLength();
   const points=Array.from({length:49},(_,i)=>{
    const p=landscape.getPointAtLength(len*i/48);
    const q=new DOMPoint(p.x,p.y).matrixTransform(m);
    return [q.x-x0,q.y-y0];
   });
   const [x,y]=points[48];
   const rail=gutter;
   // All of the connecting bend lies below the content column, never behind text.
   const copy=hero.querySelector(".route-hero-copy").getBoundingClientRect();
   const baseline=Math.max(y+12,copy.bottom-y0+15);
   const stopY=stops.map(stop=>stop.getBoundingClientRect().top-y0+(mobile?52:66));
   const turnY=Math.min(stopY[0]-12,baseline+42);
   const bend=x>rail+100?" C "+(x-25)+" "+(y+1)+" "+(x-34)+" "+baseline+" "+(x-58)+" "+baseline+
      " L "+(rail+35)+" "+baseline+" Q "+rail+" "+baseline+" "+rail+" "+turnY:
      " C "+(rail+5)+" "+y+" "+rail+" "+(y+10)+" "+rail+" "+turnY;
   const continuation="M "+x+" "+y+bend+" L "+rail+" "+stopY[2];
   for(const path of [edge,road,marking])path.setAttribute("d",continuation);
   const prefix="M "+points.map(p=>p.join(" ")).join(" L ");
   track.setAttribute("d",prefix);
   const artLength=track.getTotalLength();
   track.setAttribute("d",prefix+bend+" L "+rail+" "+stopY[0]);
   const firstLength=track.getTotalLength();
   track.setAttribute("d",prefix+bend+" L "+rail+" "+stopY[2]);
   geometry={artLength,firstLength,stopY,heroTop:h.top,baseline};
   el.dataset.ready="true";
  }
  function update(){
   frame=0;
   // Measurements use relative viewport coordinates, so scrolling does not alter the path.
   if(!geometry)measure();
   if(!geometry)return;
   const {artLength,firstLength,stopY,baseline}=geometry;
   const start=artLength*.58;
   const cursor=window.innerHeight*.43-hero.getBoundingClientRect().top;
   let distance=start,stop="hero";
   if(!media.matches){
    const t=clamp((cursor-baseline*.58)/Math.max(1,stopY[0]-baseline*.58-20),0,1);
    distance=start+(firstLength-start)*ease(t);
    if(t===1)stop="01";
    for(let i=0;i<2;i++){
     const delta=stopY[i+1]-stopY[i];
     if(cursor<stopY[i])break;
     const next=clamp((cursor-stopY[i]-delta*.23)/Math.max(1,delta*.54),0,1);
     distance=firstLength+stopY[i]-stopY[0]+delta*ease(next);
     stop=next===0?String(i+1).padStart(2,"0"):next===1?String(i+2).padStart(2,"0"):"travel";
    }
   }
   const p=track.getPointAtLength(clamp(distance,0,track.getTotalLength()));
   van.style.setProperty("--van-x",p.x+"px");van.style.setProperty("--van-y",p.y+"px");
   van.dataset.position=stop;
  }
  function schedule(){if(!frame)frame=requestAnimationFrame(update);}
  function resize(){geometry=undefined;schedule();}
  const observer=new ResizeObserver(resize);
  [hero,...stops].forEach(node=>observer.observe(node));
  window.addEventListener("scroll",schedule,{passive:true});
  window.addEventListener("resize",resize);
  media.addEventListener("change",schedule);
  document.fonts.ready.then(()=>{if(el.isConnected)resize();});
  resize();
  return ()=>{observer.disconnect();window.removeEventListener("scroll",schedule);window.removeEventListener("resize",resize);media.removeEventListener("change",schedule);if(frame)cancelAnimationFrame(frame);};
 },[]);
 return <div className="route-progress" ref={ref} aria-hidden="true">
  <svg className="route-continuation" focusable="false" width="100%" height="100%" fill="none"><path data-road-edge="" /><path data-road-fill="" /><path data-road-marking="" /><path data-road-track="" stroke="none"/></svg>
  <VanDrawing className="route-van"/>
 </div>;
}
