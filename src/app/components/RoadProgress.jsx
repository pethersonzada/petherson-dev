"use client";
import {useEffect,useRef} from "react";
import {VanDrawing} from "./RoadArtwork";
export default function RoadProgress(){
 const ref=useRef(null);
 useEffect(()=>{
  const el=ref.current;if(!el)return;
  const stops=Array.from(document.querySelectorAll("[data-route-stop]"));
  if(stops.length!==3)return;
  const media=window.matchMedia("(prefers-reduced-motion: reduce)");
  let frame=0;
  function update(){
   frame=0;
   const start=el.getBoundingClientRect().top;
   const points=stops.map((stop,i)=>Math.max(0,stop.getBoundingClientRect().top-start+(i===0?72:28)));
   const end=Math.max(1,stops[2].getBoundingClientRect().bottom-start-12);
   el.style.setProperty("--route-height",end+"px");
   if(media.matches){el.style.setProperty("--route-progress","100%");el.style.setProperty("--route-van",points[0]+"px");return;}
   const cursor=window.innerHeight*.43-start;
   let position=points[0];
   for(let i=0;i<2;i++){
    const from=points[i],to=points[i+1],delta=to-from;
    const t=Math.max(0,Math.min(1,(cursor-from-delta*.28)/Math.max(1,delta*.6)));
    position=from+delta*(t*t*(3-2*t));
    if(cursor<to)break;
   }
   el.style.setProperty("--route-progress",Math.min(100,position/end*100)+"%");
   el.style.setProperty("--route-van",position+"px");
  }
  function schedule(){if(!frame)frame=requestAnimationFrame(update);}
  const observer=new ResizeObserver(schedule);stops.forEach(stop=>observer.observe(stop));
  window.addEventListener("scroll",schedule,{passive:true});window.addEventListener("resize",schedule);media.addEventListener("change",schedule);schedule();
  return ()=>{observer.disconnect();window.removeEventListener("scroll",schedule);window.removeEventListener("resize",schedule);media.removeEventListener("change",schedule);if(frame)cancelAnimationFrame(frame);};
 },[]);
 return <div className="route-progress" ref={ref} aria-hidden="true"><div className="route-progress-fill"/><VanDrawing className="route-van"/></div>;
}
