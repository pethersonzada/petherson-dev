"use client";
import {useEffect} from "react";
export default function ProjectStampMotion(){
 useEffect(()=>{
  const cards=[...document.querySelectorAll(".route-projects .project")];
  const reduced=matchMedia("(prefers-reduced-motion: reduce)");
  if(reduced.matches)return;
  const observer=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){if(!reduced.matches)entry.target.dataset.stamped="true";observer.unobserve(entry.target);}},{threshold:.15});
  cards.forEach(card=>observer.observe(card));
  return()=>observer.disconnect();
 },[]);
 return null;
}
