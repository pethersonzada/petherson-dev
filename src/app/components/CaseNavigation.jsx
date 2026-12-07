"use client";
import {useEffect,useRef,useState} from "react";
export default function CaseNavigation({anchors,en=false}){
 const [active,setActive]=useState(anchors[0][0]),pending=useRef(null);
 useEffect(()=>{
  const ids=anchors.map(([id])=>id);
  const sections=ids.map(id=>document.getElementById(id)).filter(Boolean);
  let frame=0;
  function read(){
   frame=0;
   const target=pending.current;
   if(target){
    const section=document.getElementById(target);
    if(section&&Math.abs(section.getBoundingClientRect().top-24)<10)pending.current=null;
    else return;
   }
   // The active section is the last one whose heading has passed the reading line.
   const next=sections.filter(n=>n.getBoundingClientRect().top<=40).at(-1);
   setActive(next?.id||ids[0]);
  }
  function schedule(){if(!frame)frame=requestAnimationFrame(read);}
  function fromHash(){const id=location.hash.slice(1);if(ids.includes(id)){pending.current=id;setActive(id);schedule();}}
  function release(){pending.current=null;schedule();}
  fromHash();
  window.addEventListener("hashchange",fromHash);
  window.addEventListener("scroll",schedule,{passive:true});
  window.addEventListener("wheel",release,{passive:true});
  window.addEventListener("touchstart",release,{passive:true});
  window.addEventListener("keydown",release);
  window.addEventListener("resize",schedule);
  return()=>{cancelAnimationFrame(frame);window.removeEventListener("hashchange",fromHash);window.removeEventListener("scroll",schedule);window.removeEventListener("wheel",release);window.removeEventListener("touchstart",release);window.removeEventListener("keydown",release);window.removeEventListener("resize",schedule);};
 },[anchors]);
 return <nav className="case-navigation" aria-label={en?"On this page":"Nesta página"}>{anchors.map(([id,pt,eng])=><a key={id} href={"#"+id} aria-current={active===id?"location":undefined} onClick={()=>{pending.current=id;setActive(id);}}>{en?eng:pt}</a>)}</nav>;
}
