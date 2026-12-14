"use client";
import {useEffect} from "react";
import {usePathname} from "next/navigation";

const sections=new Set(["projetos","sobre","contato"]);
const normalPath=path=>path.replace(/\/$/,"")||"/";
const clamp=(value,min,max)=>Math.min(max,Math.max(min,value));
// Continuous acceleration and deceleration, with zero velocity at either end.
const ease=t=>t*t*(3-2*t);
const durationFor=distance=>distance<160?clamp(distance*3,180,750):clamp(650+distance*.38,800,1200);

export default function AnchorNavigation(){
 const path=usePathname();
 useEffect(()=>{
  const preference=matchMedia("(prefers-reduced-motion: reduce)");
  let frame=0,active=null;
  function cancel(){if(frame)cancelAnimationFrame(frame);frame=0;active=null;}
  function destination(target){
   const root=document.documentElement,header=document.querySelector("body>header.bar");
   const padding=parseFloat(getComputedStyle(root).scrollPaddingTop)||0;
   const margin=parseFloat(getComputedStyle(target).scrollMarginTop)||0;
   const offset=Math.max(header?.getBoundingClientRect().height||0,padding+margin);
   return clamp(window.scrollY+target.getBoundingClientRect().top-offset,0,Math.max(0,root.scrollHeight-root.clientHeight));
  }
  function finish(target,url){
   cancel();
   // Preserve hash/history and keyboard navigation without triggering native jump.
   if(location.hash!==url.hash)history.pushState(null,"",url.pathname+url.search+url.hash);
   const hadTabIndex=target.hasAttribute("tabindex");
   if(!hadTabIndex)target.setAttribute("tabindex","-1");
   target.focus({preventScroll:true});
   if(!hadTabIndex)target.removeAttribute("tabindex");
  }
  function start(target,url){
   const from=window.scrollY,to=destination(target),distance=Math.abs(to-from);
   if(preference.matches||distance<2){window.scrollTo({top:to,behavior:"instant"});finish(target,url);return;}
   const duration=durationFor(distance);
   const started=performance.now();
   function tick(now){
    if(!active)return;
    const t=clamp((now-started)/duration,0,1);
    window.scrollTo({top:from+(to-from)*ease(t),behavior:"instant"});
    if(t<1)frame=requestAnimationFrame(tick);
    else{window.scrollTo({top:destination(target),behavior:"instant"});finish(target,url);}
   }
   frame=requestAnimationFrame(tick);
  }
  function click(event){
   if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.altKey||event.shiftKey)return;
   const link=event.target.closest?.("a[href]");
   if(!link||link.hasAttribute("download")||(link.target&&link.target!=="_self"))return;
   const url=new URL(link.href,location.href),id=url.hash.slice(1);
   if(url.origin!==location.origin||normalPath(url.pathname)!==normalPath(location.pathname)||url.search!==location.search||!sections.has(id))return;
   const target=document.getElementById(id);
   if(!target)return;
   event.preventDefault();cancel();active={target,url};
   // Let the existing React mobile menu close before measuring the header.
   frame=requestAnimationFrame(()=>{frame=requestAnimationFrame(()=>{if(active)start(target,url);});});
  }
  function key(event){if(["ArrowUp","ArrowDown","PageUp","PageDown","Home","End"," ","Escape"].includes(event.key))cancel();}
  function preferenceChanged(){if(preference.matches&&active){const {target,url}=active;window.scrollTo({top:destination(target),behavior:"instant"});finish(target,url);}}
  document.addEventListener("click",click,true);
  window.addEventListener("wheel",cancel,{passive:true});
  window.addEventListener("touchstart",cancel,{passive:true});
  window.addEventListener("pointerdown",cancel,{passive:true});
  window.addEventListener("keydown",key);
  window.addEventListener("resize",cancel,{passive:true});
  window.addEventListener("popstate",cancel);
  preference.addEventListener("change",preferenceChanged);
  return()=>{cancel();document.removeEventListener("click",click,true);window.removeEventListener("wheel",cancel);window.removeEventListener("touchstart",cancel);window.removeEventListener("pointerdown",cancel);window.removeEventListener("keydown",key);window.removeEventListener("resize",cancel);window.removeEventListener("popstate",cancel);preference.removeEventListener("change",preferenceChanged);};
 },[path]);
 return null;
}
