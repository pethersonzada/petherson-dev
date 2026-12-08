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
   const mobile=matchMedia("(max-width:899px)").matches;
   // Convert CSS-pixel travel into SVG units, including the mobile slice scale.
   const scale=svg.getScreenCTM()?.d||1;
   const distance=Math.min(1,Math.max(0,window.scrollY/(mobile?180:360)));
   const offsets=mobile?[12,2,-8]:[8,3,-3];
   for(const [i,layer] of ["sky","ridge","ground"].entries())svg.style.setProperty("--engraving-"+layer+"-y",String(distance*offsets[i]/scale)+"px");
  }
  function schedule(){if(!frame)frame=requestAnimationFrame(update);}
  const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible)schedule();});
  observer.observe(svg);
  window.addEventListener("scroll",schedule,{passive:true});
  window.addEventListener("resize",schedule);
  reduced.addEventListener("change",schedule);
  schedule();
  return()=>{cancelAnimationFrame(frame);observer.disconnect();window.removeEventListener("scroll",schedule);window.removeEventListener("resize",schedule);reduced.removeEventListener("change",schedule);reset();};
 },[]);
 return null;
}
