"use client";
import {useEffect,useRef,useState} from "react";
import StaticImage from "./StaticImage";

// Reserve the real aspect ratio from the initial HTML. Native lazy loading
// can fetch images well outside the viewport; the case gallery needs only
// images approaching the viewport. Each original remains available without JS.
export default function DeferredGalleryImage(options){
 const ref=useRef(null),[ready,setReady]=useState(false);
 const {width,height,alt}=options;
 useEffect(()=>{
  if(!ref.current||ready)return;
  if(!("IntersectionObserver" in window)){const frame=requestAnimationFrame(()=>setReady(true));return ()=>cancelAnimationFrame(frame);}
  const observer=new IntersectionObserver(entries=>{
   if(entries.some(entry=>entry.isIntersecting)){observer.disconnect();setReady(true);}
  },{rootMargin:"200px 0px"});
  observer.observe(ref.current);
  return ()=>observer.disconnect();
 },[ready]);
 if(ready)return <StaticImage {...options} loading="eager"/>;
 const placeholder="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+width+'" height="'+height+'"/>');
 return <>
  {/* eslint-disable-next-line @next/next/no-img-element */}
  <img ref={ref} className="case-deferred-placeholder" src={placeholder} width={width} height={height} alt={alt} style={{aspectRatio:width+" / "+height}}/>
  <noscript><StaticImage {...options}/></noscript>
 </>;
}
