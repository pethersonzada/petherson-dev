"use client";
import {useEffect,useRef,useState} from "react";
export default function CaseNavigation({anchors,en=false}){
 const [active,setActive]=useState(anchors[0][0]),pending=useRef(null),progress=useRef(null);
 useEffect(()=>{
  const ids=anchors.map(([id])=>id),sections=ids.map(id=>document.getElementById(id)).filter(Boolean);
  let observer,resizeObserver,frame=0,readingLine=68;
  const sidebar=document.querySelector(".case-sidebar"),firstLink=sidebar?.querySelector(".case-navigation a");
  function read(){
   frame=0;
   const article=progress.current?.closest("article");if(article){const r=article.getBoundingClientRect(),distance=Math.max(1,r.height-innerHeight+80);progress.current.style.transform="scaleX("+Math.max(0,Math.min(1,(80-r.top)/distance))+")";}
   const target=pending.current&&document.getElementById(pending.current);
   if(target){
    const margin=parseFloat(getComputedStyle(target).scrollMarginTop)||0;
    if(Math.abs(target.getBoundingClientRect().top-margin)<=2)pending.current=null;
    else return;
   }
   const visible=sections.map(n=>({id:n.id,rect:n.getBoundingClientRect()})).filter(({rect})=>rect.bottom>0&&rect.top<innerHeight);
   // Select a section intersecting the reading line, or the next visible
   // section when that line falls in the spacing between sections.
   const next=visible.find(({rect})=>rect.top<=readingLine&&rect.bottom>readingLine)||visible.find(({rect})=>rect.top>readingLine)||visible.at(-1);
   if(next)setActive(next.id);else if(scrollY===0)setActive(ids[0]);
  }
  function schedule(){if(!frame)frame=requestAnimationFrame(read);}
  function observe(){
   observer?.disconnect();
   readingLine=(Math.max(0,parseFloat(getComputedStyle(sidebar).top)||0))+(firstLink?.getBoundingClientRect().height||44);
   if("IntersectionObserver" in window){
    observer=new IntersectionObserver(schedule,{rootMargin:"0px 0px -"+Math.max(0,innerHeight-readingLine)+"px 0px",threshold:0});
    sections.forEach(n=>observer.observe(n));
   }
   schedule();
  }
  function fromHash(){const id=location.hash.slice(1);if(ids.includes(id)){pending.current=id;setActive(id);schedule();}}
  function release(){pending.current=null;schedule();}
  function key(event){if(["ArrowUp","ArrowDown","PageUp","PageDown","Home","End"," "].includes(event.key))release();}
  observe();fromHash();
  if("ResizeObserver" in window){resizeObserver=new ResizeObserver(schedule);sections.forEach(n=>resizeObserver.observe(n));}
  window.addEventListener("hashchange",fromHash);window.addEventListener("scroll",schedule,{passive:true});window.addEventListener("scrollend",release);window.addEventListener("wheel",release,{passive:true});window.addEventListener("touchstart",release,{passive:true});window.addEventListener("keydown",key);window.addEventListener("resize",observe);
  return()=>{cancelAnimationFrame(frame);observer?.disconnect();resizeObserver?.disconnect();window.removeEventListener("hashchange",fromHash);window.removeEventListener("scroll",schedule);window.removeEventListener("scrollend",release);window.removeEventListener("wheel",release);window.removeEventListener("touchstart",release);window.removeEventListener("keydown",key);window.removeEventListener("resize",observe);};
 },[anchors]);
 return <><div className="case-reading-progress" aria-hidden="true"><span ref={progress}/></div><nav className="case-navigation" aria-label={en?"On this page":"Nesta página"}>{anchors.map(([id,pt,eng])=><a key={id} href={"#"+id} aria-current={active===id?"location":undefined} onClick={()=>{pending.current=id;setActive(id);}}>{en?eng:pt}</a>)}</nav></>;
}
