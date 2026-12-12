"use client";
import {useEffect,useRef} from "react";
import {usePathname} from "next/navigation";

const ease="cubic-bezier(.22,.8,.26,1)";
const cards=".showcase-card";
const reveals=".showcase-card .product-art,.story-images,.walkthrough-stage,.contribution-band h2,.next-product-link";
const clamp=(value,min,max)=>Math.max(min,Math.min(max,value));

export default function MotionExperience(){
 const path=usePathname(),previous=useRef(path),bar=useRef(null);
 useEffect(()=>{
  const main=document.getElementById("conteudo"),root=document.documentElement,progress=bar.current;
  const reduced=matchMedia("(prefers-reduced-motion: reduce)"),fine=matchMedia("(hover: hover) and (pointer: fine)");
  const svg=main?.querySelector(".intro-preview");
  const nativeProgress=CSS.supports("animation-timeline: scroll(root block)");
  const needsScroll=!nativeProgress||Boolean(svg);
  let frame=0,pointerFrame=0,active=null,point=null,observer,routeAnimation;
  const animated=new Set();
  const clearCard=()=>{if(active){active.style.removeProperty("--motion-x");active.style.removeProperty("--motion-y");active.removeAttribute("data-motion-pointer");active=null;}};
  function paint(){
   frame=0;
   const y=window.scrollY;
   if(!nativeProgress){
    const max=root.scrollHeight-innerHeight;
    progress.style.transform="scaleX("+(max>0?clamp(y/max,0,1):0)+")";
   }
   if(svg&&!reduced.matches){
    const distance=clamp(y,0,360);
    svg.style.setProperty("--motion-sky",distance*.07+"px");
    svg.style.setProperty("--motion-cloud",distance*.035+"px");
   }else svg?.style.removeProperty("--motion-sky");
  }
  const schedule=()=>{if(!frame)frame=requestAnimationFrame(paint);};
  function pointer(event){
   if(reduced.matches||!fine.matches||event.pointerType==="touch")return;
   const card=event.target.closest?.(cards);
   if(!card){clearCard();return;}
   if(active!==card){clearCard();active=card;card.setAttribute("data-motion-pointer","");}
   point=[event.clientX,event.clientY];
   if(pointerFrame)return;
   pointerFrame=requestAnimationFrame(()=>{
    pointerFrame=0;if(!active||!point)return;
    const rect=active.getBoundingClientRect();
    active.style.setProperty("--motion-x",clamp((point[0]-rect.left)/rect.width-.5,-.5,.5)*30+"px");
    active.style.setProperty("--motion-y",clamp((point[1]-rect.top)/rect.height-.5,-.5,.5)*24+"px");
   });
  }
  const leave=event=>{if(active&&!active.contains(event.relatedTarget))clearCard();};
  function stopMotion(){
   observer?.disconnect();routeAnimation?.cancel();
   animated.forEach(animation=>animation.cancel());animated.clear();
   clearCard();svg?.style.removeProperty("--motion-sky");svg?.style.removeProperty("--motion-cloud");
  }
  function observe(){
   if(reduced.matches||!main||!("IntersectionObserver" in window))return;
   observer?.disconnect();
   // Conteúdo permanece visível antes da animação, inclusive sem JavaScript.
   const initialized=new WeakSet();
   observer=new IntersectionObserver(entries=>{
    for(const {target,isIntersecting,boundingClientRect} of entries){
     if(!initialized.has(target)){initialized.add(target);if(boundingClientRect.top<innerHeight){observer.unobserve(target);continue;}}
     if(!isIntersecting)continue;
     observer.unobserve(target);
     if(target.contains(document.activeElement))continue;
     const animation=target.animate([{clipPath:"inset(12% 0 12% 0)",translate:"0 28px",opacity:.72},{clipPath:"inset(0 0 0 0)",translate:"0 0",opacity:1}],{duration:620,easing:ease});
     animated.add(animation);animation.finished.catch(()=>{}).finally(()=>animated.delete(animation));
    }
   },{threshold:.12});
   for(const target of main.querySelectorAll(reveals))observer.observe(target);
  }
  if(previous.current!==path&&!reduced.matches&&main&&!location.hash){
   routeAnimation=main.animate([{opacity:.72,translate:"0 18px"},{opacity:1,translate:"0 0"}],{duration:360,easing:ease});
  }
  previous.current=path;
  observe();if(needsScroll)schedule();
  const preference=()=>{stopMotion();observe();schedule();};
  const focus=event=>{for(const animation of animated){if(animation.effect?.target?.contains(event.target))animation.finish();}};
  if(needsScroll)window.addEventListener("scroll",schedule,{passive:true});
  window.addEventListener("resize",schedule,{passive:true});
  const resize=!nativeProgress&&typeof ResizeObserver==="function"?new ResizeObserver(schedule):null;
  if(main)resize?.observe(main);
  main?.addEventListener("pointermove",pointer,{passive:true});
  main?.addEventListener("pointerout",leave);
  main?.addEventListener("focusin",focus);
  reduced.addEventListener("change",preference);fine.addEventListener("change",clearCard);
  return ()=>{
   stopMotion();cancelAnimationFrame(frame);cancelAnimationFrame(pointerFrame);resize?.disconnect();
   window.removeEventListener("scroll",schedule);window.removeEventListener("resize",schedule);
   main?.removeEventListener("pointermove",pointer);main?.removeEventListener("pointerout",leave);main?.removeEventListener("focusin",focus);
   reduced.removeEventListener("change",preference);fine.removeEventListener("change",clearCard);
  };
 },[path]);
 return <div ref={bar} className="motion-reading-progress" aria-hidden="true"/>;
}
