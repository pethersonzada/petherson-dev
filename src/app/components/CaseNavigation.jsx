"use client";
import {useEffect,useRef,useState} from "react";
export default function CaseNavigation({anchors,en=false}){
 const [active,setActive]=useState(anchors[0][0]),pending=useRef(null);
 useEffect(()=>{
  const ids=anchors.map(([id])=>id),sections=ids.map(id=>document.getElementById(id)).filter(Boolean);
  let observer,frame=0;
  function read(){
   frame=0;
   const target=pending.current&&document.getElementById(pending.current);
   if(target){
    const margin=parseFloat(getComputedStyle(target).scrollMarginTop)||0;
    if(Math.abs(target.getBoundingClientRect().top-margin)<=2)pending.current=null;
    else return;
   }
   const next=sections.filter(n=>n.getBoundingClientRect().top<=40).at(-1);
   setActive(next?.id||ids[0]);
  }
  function schedule(){if(!frame)frame=requestAnimationFrame(read);}
  function observe(){
   observer?.disconnect();
   if("IntersectionObserver" in window){
    observer=new IntersectionObserver(schedule,{rootMargin:"0px 0px -"+Math.max(0,innerHeight-40)+"px 0px",threshold:0});
    sections.forEach(n=>observer.observe(n));
   }
   schedule();
  }
  function fromHash(){const id=location.hash.slice(1);if(ids.includes(id)){pending.current=id;setActive(id);schedule();}}
  function release(){pending.current=null;schedule();}
  function key(event){if(["ArrowUp","ArrowDown","PageUp","PageDown","Home","End"," "].includes(event.key))release();}
  observe();fromHash();
  window.addEventListener("hashchange",fromHash);window.addEventListener("scroll",schedule,{passive:true});window.addEventListener("scrollend",release);window.addEventListener("wheel",release,{passive:true});window.addEventListener("touchstart",release,{passive:true});window.addEventListener("keydown",key);window.addEventListener("resize",observe);
  return()=>{cancelAnimationFrame(frame);observer?.disconnect();window.removeEventListener("hashchange",fromHash);window.removeEventListener("scroll",schedule);window.removeEventListener("scrollend",release);window.removeEventListener("wheel",release);window.removeEventListener("touchstart",release);window.removeEventListener("keydown",key);window.removeEventListener("resize",observe);};
 },[anchors]);
 return <nav className="case-navigation" aria-label={en?"On this page":"Nesta página"}>{anchors.map(([id,pt,eng])=><a key={id} href={"#"+id} aria-current={active===id?"location":undefined} onClick={()=>{pending.current=id;setActive(id);}}>{en?eng:pt}</a>)}</nav>;
}
