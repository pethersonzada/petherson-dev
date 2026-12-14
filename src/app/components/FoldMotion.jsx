"use client";
import {useEffect} from "react";
import {usePathname} from "next/navigation";
export default function FoldMotion(){
 const path=usePathname();
 useEffect(()=>{
  const reduced=matchMedia("(prefers-reduced-motion: reduce)"),wide=matchMedia("(min-width: 901px) and (pointer:fine)");
  const root=document.documentElement,clamp=n=>Math.max(0,Math.min(1,n)),smooth=n=>{n=clamp(n);return n*n*(3-2*n);};
  let raf=0,items=[],pointer={x:0,y:0},current={x:0,y:0},observer,dirty=true;
  const props=["--fold-p","--fold-in","--scene-enter","--scene-exit","--scene-open","--scene-travel","--cursor-x","--cursor-y"];
  function draw(){
   raf=0;const h=innerHeight;current.x+=(pointer.x-current.x)*.16;current.y+=(pointer.y-current.y)*.16;
   const measures=items.map(el=>[el,el.getBoundingClientRect()]);
   for(const [el,r] of measures){
    const p=clamp((h*.92-r.top)/Math.max(h*.75,r.height+h*.12)),enter=smooth((h-r.top)/(h*.66)),exit=smooth((h*.24-r.bottom)/(h*.75)+.4);
    const q=smooth(p),open=smooth(p*2.7),travel=smooth((p-.16)/.70);
    const values=[q,1-q,enter,exit,open,travel,current.x,current.y];
    props.forEach((key,i)=>el.style.setProperty(key,values[i].toFixed(4)));
   }
   dirty=false;if(Math.abs(pointer.x-current.x)+Math.abs(pointer.y-current.y)>.004)schedule();
  }
  function schedule(){if(!raf&&!reduced.matches)raf=requestAnimationFrame(draw);}
  function collect(){items=[...document.querySelectorAll(".fold-opening,.fold-work,.fold-section-title,.fold-about,.fold-contact,.product-opening,.story-panel,.fold-case-reel,.walkthrough,.contribution-band,.scope-band,.case-gallery-section,.next-product")];schedule();}
  function clear(){items.forEach(el=>props.forEach(key=>el.style.removeProperty(key)));items=[];}
  function reset(){if(raf)cancelAnimationFrame(raf);raf=0;clear();delete root.dataset.foldMotion;if(!reduced.matches){root.dataset.foldMotion=wide.matches?"wide":"compact";collect();}}
  function move(e){if(!wide.matches)return;pointer={x:(e.clientX/innerWidth-.5)*2,y:(e.clientY/innerHeight-.5)*2};schedule();}
  function leave(){pointer={x:0,y:0};schedule();}
  reset();
  observer=new ResizeObserver(()=>{if(!dirty){dirty=true;schedule();}});const main=document.querySelector("main");if(main)observer.observe(main);
  addEventListener("scroll",schedule,{passive:true});addEventListener("resize",reset,{passive:true});addEventListener("pointermove",move,{passive:true});document.addEventListener("pointerleave",leave);
  reduced.addEventListener("change",reset);wide.addEventListener("change",reset);
  return()=>{observer.disconnect();removeEventListener("scroll",schedule);removeEventListener("resize",reset);removeEventListener("pointermove",move);document.removeEventListener("pointerleave",leave);reduced.removeEventListener("change",reset);wide.removeEventListener("change",reset);if(raf)cancelAnimationFrame(raf);clear();delete root.dataset.foldMotion;};
 },[path]);
 return null;
}
