"use client";
import {useEffect} from "react";
import {usePathname} from "next/navigation";
export default function FoldMotion(){
 const path=usePathname();
 useEffect(()=>{
  const media=matchMedia("(prefers-reduced-motion: reduce)"),desktop=matchMedia("(min-width: 901px) and (pointer:fine)");
  let raf=0,items=[],root=document.documentElement;
  const clamp=n=>Math.max(0,Math.min(1,n));
  function draw(){
   raf=0;const h=innerHeight;
   for(const el of items){const r=el.getBoundingClientRect();if(r.bottom<-h||r.top>h*1.5)continue;
    const p=clamp((h*.86-r.top)/Math.max(h*.65,r.height-h*.22));
    const q=p*p*(3-2*p);
    el.style.setProperty("--fold-p",q.toFixed(4));
    el.style.setProperty("--fold-in",(1-q).toFixed(4));
   }
  }
  const schedule=()=>{if(!raf)raf=requestAnimationFrame(draw);};
  function reset(){
   if(raf)cancelAnimationFrame(raf);raf=0;
   items.forEach(el=>{el.style.removeProperty("--fold-p");el.style.removeProperty("--fold-in");});
   items=[];delete root.dataset.foldMotion;
   if(!media.matches){root.dataset.foldMotion=desktop.matches?"wide":"compact";items=[...document.querySelectorAll(".fold-work,.fold-opening,.story-panel,.product-opening")];schedule();}
  }
  reset();addEventListener("scroll",schedule,{passive:true});addEventListener("resize",reset,{passive:true});media.addEventListener("change",reset);desktop.addEventListener("change",reset);
  return()=>{removeEventListener("scroll",schedule);removeEventListener("resize",reset);media.removeEventListener("change",reset);desktop.removeEventListener("change",reset);if(raf)cancelAnimationFrame(raf);items.forEach(el=>{el.style.removeProperty("--fold-p");el.style.removeProperty("--fold-in");});delete root.dataset.foldMotion;};
 },[path]);
 return null;
}
