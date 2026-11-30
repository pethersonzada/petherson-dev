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
  const stops=Array.from(document.querySelectorAll("[data-route-stop]"));
  if(!el||!landscape||stops.length!==3)return;
  const svg=el.querySelector("svg.route-continuation");
  const edge=svg.querySelector("[data-road-edge]");
  const road=svg.querySelector("[data-road-fill]");
  const marking=svg.querySelector("[data-road-marking]");
  const track=svg.querySelector("[data-road-track]");
  const van=el.querySelector(".route-van");
  const media=window.matchMedia("(prefers-reduced-motion: reduce)");
  let frame=0,geometry,active=true;
  function measure(){
   const h=hero.getBoundingClientRect(),last=stops[2].getBoundingClientRect();
   const mobile=window.matchMedia("(max-width:760px)").matches;
   const width=document.documentElement.clientWidth;
   const height=Math.max(1,mobile?h.height:last.bottom-h.top+8);
   el.style.left=-h.left+"px";
   el.style.top="0px";
   el.style.width=width+"px";
   el.style.height=height+"px";
   svg.setAttribute("viewBox","0 0 "+width+" "+height);
   const origin=svg.getBoundingClientRect(),x0=origin.left,y0=origin.top;
   const m=landscape.getScreenCTM();if(!m)return;
   // Match the foreground ribbon exactly at its open cross-section.
   const scale=Math.hypot(m.a,m.b);
   edge.style.strokeWidth=(34*scale)+"px";road.style.strokeWidth=(24*scale)+"px";marking.style.strokeWidth=(2.2*scale)+"px";
   const len=landscape.getTotalLength();
   const points=Array.from({length:97},(_,i)=>{
    const p=landscape.getPointAtLength(len*i/96);
    const q=new DOMPoint(p.x,p.y).matrixTransform(m);
    return [q.x-x0,q.y-y0];
   });
   const [x,y]=points[96];
   const prefix="M "+points.map(p=>p.join(" ")).join(" L ");
   track.setAttribute("d",prefix);
   const artLength=track.getTotalLength();
   const stopY=stops.map(stop=>stop.getBoundingClientRect().top-y0+66);
   const rail=Math.max(38,h.left-x0-12);
   let firstLength=artLength;
   if(mobile){
    for(const path of [edge,road,marking])path.removeAttribute("d");
   }else{
    const baseline=Math.max(y+12,hero.querySelector(".route-hero-copy").getBoundingClientRect().bottom-y0+24);
    const turn=Math.min(stopY[0]-18,baseline+65);
    // A tangent-continuous sweep below the copy, then down the outer margin.
    const bend=" C "+(x-85)+" "+(y+1)+" "+(rail+195)+" "+baseline+" "+(rail+100)+" "+baseline+
     " C "+(rail+30)+" "+baseline+" "+rail+" "+(turn-45)+" "+rail+" "+turn+
     " C "+rail+" "+(turn+18)+" "+rail+" "+(stopY[0]-18)+" "+rail+" "+stopY[0];
    const tail=" L "+rail+" "+stopY[2];
    const continuation="M "+(x+1)+" "+y+bend+tail;
    for(const path of [edge,road,marking])path.setAttribute("d",continuation);
    track.setAttribute("d",prefix+bend);
    firstLength=track.getTotalLength();
    track.setAttribute("d",prefix+bend+tail);
   }
   geometry={artLength,firstLength,stopY,rail,mobile};
   el.dataset.ready="true";
   el.dataset.mobile=String(mobile);
  }
  function update(){
   frame=0;if(!active)return;
   if(!geometry)measure();
   if(!geometry)return;
   const {artLength,firstLength,stopY,rail,mobile}=geometry;
   const start=artLength*.58;
   const cursor=window.innerHeight*.43-hero.getBoundingClientRect().top;
   let distance=start,stop="hero";
   if(!media.matches){
    if(mobile){
     // Mobile has no road alongside cards. Stop before the artwork's left edge.
     const max=artLength*.82;
     distance=start+(max-start)*ease(clamp(window.scrollY/Math.max(1,hero.offsetHeight*.65),0,1));
    }else{
     const t=clamp(window.scrollY/Math.max(1,stopY[0]-window.innerHeight*.43+hero.getBoundingClientRect().top+window.scrollY-20),0,1);
     distance=start+(firstLength-start)*ease(t);
     if(t===1)stop="01";
     for(let i=0;i<2;i++){
      if(cursor<stopY[i])break;
      const delta=stopY[i+1]-stopY[i];
      const next=clamp((cursor-stopY[i]-delta*.23)/Math.max(1,delta*.54),0,1);
      distance=firstLength+stopY[i]-stopY[0]+delta*ease(next);
      stop=next===0?String(i+1).padStart(2,"0"):next===1?String(i+2).padStart(2,"0"):"travel";
     }
    }
   }
   const limit=track.getTotalLength();
   const p=track.getPointAtLength(clamp(distance,0,limit));
   const parked=!mobile&&/^0[123]$/.test(stop);
   const cx=parked?rail:p.x,cy=parked?stopY[Number(stop)-1]:p.y;
   const q=track.getPointAtLength(clamp(distance+2,0,limit));
   const before=track.getPointAtLength(clamp(distance-2,0,limit));
   const angle=parked?90:Math.atan2(q.y-before.y,q.x-before.x)*180/Math.PI;
   van.style.setProperty("--van-x",cx+"px");van.style.setProperty("--van-y",cy+"px");
   van.style.setProperty("--van-angle",(angle>90?angle-180:angle< -90?angle+180:angle)+"deg");
   van.style.setProperty("--van-flip",Math.abs(angle)>90?"-1":"1");
   van.dataset.position=stop;
  }
  function schedule(){if(active&&!frame)frame=requestAnimationFrame(update);}
  function resize(){geometry=undefined;schedule();}
  const observer=new ResizeObserver(resize);
  [hero,...stops].forEach(node=>observer.observe(node));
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
