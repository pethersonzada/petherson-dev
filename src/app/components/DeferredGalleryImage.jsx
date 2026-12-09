"use client";
import {useEffect,useRef,useState} from "react";
import StaticImage,{staticImageProps} from "./StaticImage";

// Reserve the real aspect ratio from the initial HTML. Native lazy loading
// can fetch images well outside the viewport; the case gallery needs only
// images approaching the viewport. Each original remains available without JS.
export default function DeferredGalleryImage({rootMargin="200px 0px",...options}){
 const ref=useRef(null),[ready,setReady]=useState(false);
 const {width,height,alt}=options;
 useEffect(()=>{
  if(!ref.current||ready)return;
  if(!("IntersectionObserver" in window)){const frame=requestAnimationFrame(()=>setReady(true));return ()=>cancelAnimationFrame(frame);}
  const observer=new IntersectionObserver(entries=>{
   if(entries.some(entry=>entry.isIntersecting)){observer.disconnect();setReady(true);}
  },{rootMargin});
  observer.observe(ref.current);
  return ()=>observer.disconnect();
 },[ready,rootMargin]);
 const placeholder="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+width+'" height="'+height+'"/>');
 const props=ready?staticImageProps({...options,loading:"eager"}):{className:"case-deferred-placeholder",src:placeholder,width,height,alt,style:{aspectRatio:width+" / "+height}};
 return <>
  {/* Keep the same DOM element so focus, scroll targets and observers stay valid. */}
  {/* eslint-disable-next-line @next/next/no-img-element */}
  <img ref={ref} {...props}/>
  <noscript><StaticImage {...options}/></noscript>
 </>;
}
