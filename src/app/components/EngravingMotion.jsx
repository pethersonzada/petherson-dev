"use client";
import {useEffect} from "react";

// The SVG is server-rendered and complete before hydration. Only its decorative
// layer transforms are updated; no content is gated on JavaScript.
export default function EngravingMotion(){
 useEffect(()=>{
  const svg=document.querySelector(".rota-home .road-landscape");
  if(!svg)return;
  const reduced=matchMedia("(prefers-reduced-motion: reduce)");
  let frame=0,visible=true;
  const reset=()=>{for(const layer of ["sky","ridge","ground"])svg.style.removeProperty("--engraving-"+layer+"-y");};
  function update(){
   frame=0;
   if(reduced.matches){reset();return;}
   if(!visible)return;
   const distance=Math.min(1,Math.max(0,window.scrollY/360));
   svg.style.setProperty("--engraving-sky-y",String(distance*8)+"px");
   svg.style.setProperty("--engraving-ridge-y",String(distance*3)+"px");
   svg.style.setProperty("--engraving-ground-y",String(distance*-3)+"px");
  }
  function schedule(){if(!frame)frame=requestAnimationFrame(update);}
  const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible)schedule();});
  observer.observe(svg);
  window.addEventListener("scroll",schedule,{passive:true});
  reduced.addEventListener("change",schedule);
  schedule();
  return()=>{cancelAnimationFrame(frame);observer.disconnect();window.removeEventListener("scroll",schedule);reduced.removeEventListener("change",schedule);reset();};
 },[]);
 return null;
}
