"use client";
import {useEffect,useRef,useState} from "react";
export default function CaseNavigation({anchors,en=false}){
 const [active,setActive]=useState(anchors[0][0]),nav=useRef(null);
 useEffect(()=>{
  const ids=anchors.map(([id])=>id),seen=new Set();
  const sections=ids.map(id=>document.getElementById(id)).filter(Boolean);
  function fromHash(){const id=location.hash.slice(1);if(ids.includes(id))setActive(id);}
  fromHash();
  window.addEventListener("hashchange",fromHash);
  let observer;
  if("IntersectionObserver" in window){
   observer=new IntersectionObserver(entries=>{
    for(const entry of entries){if(entry.isIntersecting)seen.add(entry.target.id);else seen.delete(entry.target.id);}
    const next=ids.filter(id=>seen.has(id)).at(-1);
    if(next)setActive(next);
   },{rootMargin:"0px 0px -65% 0px",threshold:0});
   sections.forEach(section=>observer.observe(section));
  }
  return()=>{observer?.disconnect();window.removeEventListener("hashchange",fromHash);};
 },[anchors]);
 return <nav ref={nav} className="case-navigation" aria-label={en?"On this page":"Nesta página"}>{anchors.map(([id,pt,eng])=><a key={id} href={"#"+id} aria-current={active===id?"location":undefined} onClick={()=>setActive(id)}>{en?eng:pt}</a>)}</nav>;
}
