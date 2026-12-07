"use client";
import {useEffect,useRef,useState} from "react";
export default function CaseNavigation({anchors,en=false}){
 const [active,setActive]=useState(anchors[0][0]),pending=useRef(null);
 useEffect(()=>{
  const ids=anchors.map(([id])=>id),sections=ids.map(id=>document.getElementById(id)).filter(Boolean);
  let observer;
  function read(){if(pending.current)return;const next=sections.filter(n=>n.getBoundingClientRect().top<=40).at(-1);setActive(next?.id||ids[0]);}
  function observe(){observer?.disconnect();if("IntersectionObserver" in window){observer=new IntersectionObserver(read,{rootMargin:"0px 0px -"+Math.max(0,innerHeight-40)+"px 0px",threshold:0});sections.forEach(n=>observer.observe(n));}}
  function fromHash(){const id=location.hash.slice(1);if(ids.includes(id)){pending.current=id;setActive(id);}}
  function release(){pending.current=null;read();}
  function key(event){if(["ArrowUp","ArrowDown","PageUp","PageDown","Home","End"," "].includes(event.key))release();}
  observe();fromHash();
  window.addEventListener("hashchange",fromHash);window.addEventListener("wheel",release,{passive:true});window.addEventListener("touchstart",release,{passive:true});window.addEventListener("keydown",key);window.addEventListener("resize",observe);
  return()=>{observer?.disconnect();window.removeEventListener("hashchange",fromHash);window.removeEventListener("wheel",release);window.removeEventListener("touchstart",release);window.removeEventListener("keydown",key);window.removeEventListener("resize",observe);};
 },[anchors]);
 return <nav className="case-navigation" aria-label={en?"On this page":"Nesta página"}>{anchors.map(([id,pt,eng])=><a key={id} href={"#"+id} aria-current={active===id?"location":undefined} onClick={()=>{pending.current=id;setActive(id);}}>{en?eng:pt}</a>)}</nav>;
}
