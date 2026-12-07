"use client";
import {useEffect,useRef} from "react";
import {VanDrawing} from "./RoadArtwork";
import {projectEngravingPath,connectRoad,createScrollMapping,distanceAtScroll,turnRadius,wideningClip} from "../data/roadGeometry.mjs";
export default function RoadProgress(){
 const ref=useRef(null);
 useEffect(()=>{
  const el=ref.current,hero=el?.closest(".rota-home"),main=hero?.closest("main");
  const landscape=hero?.querySelector("[data-landscape-road]"),channel=main?.querySelector(".route-channel"),footer=document.querySelector("body > footer"),contact=hero?.querySelector(".hero-contact"),divider=main?.querySelector(".route-index");
  if(!el||!hero||!main||!landscape||!channel||!footer||!contact||!divider)return;
  const svg=el.querySelector("svg"),track=svg.querySelector("[data-road-track]"),edge=svg.querySelector("[data-road-edge]"),fill=svg.querySelector("[data-road-fill]"),mark=svg.querySelector("[data-road-marking]"),clip=svg.querySelector("clipPath rect"),terminal=svg.querySelector("[data-road-terminal]"),van=el.querySelector(".route-van");
  const reduced=window.matchMedia("(prefers-reduced-motion: reduce)");
  let frame=0,idle=0,timer=0,started=false,dirty=true,active=true,geometry=null,signature="";
  function measure(){
   const bounds=hero.getBoundingClientRect(),rail=channel.getBoundingClientRect(),foot=footer.getBoundingClientRect(),copy=contact.getBoundingClientRect(),line=divider.getBoundingClientRect(),matrix=landscape.getScreenCTM();
   if(!matrix||!bounds.width||!rail.width)return;
   const x0=bounds.left,y0=bounds.top,width=bounds.width,height=foot.bottom-y0,scale=Math.hypot(matrix.a,matrix.b);
   const art=projectEngravingPath(landscape.getAttribute("d"),matrix,{x:x0,y:y0});
   const center=rail.left+rail.width/2-x0,stroke=Math.max(14,34*scale),inside=Math.max(10,24*scale),markWidth=Math.max(.85,2.2*scale);
   // The horizontal centreline is the midpoint of the actual clear band.
   const baseline=(copy.bottom+line.top)/2-y0;
   const finish=foot.top-y0+foot.height/2;
   const maxScroll=Math.max(0,document.documentElement.scrollHeight-window.innerHeight);
   const next=[width,height,center,stroke,baseline,finish,maxScroll,window.innerHeight,art.path].join("|");
   dirty=false;
   if(next===signature&&geometry)return;
   signature=next;
   const path=connectRoad(art,center,baseline,finish,rail.width);
   el.style.width=width+"px";el.style.height=height+"px";
   svg.setAttribute("viewBox","0 0 "+width+" "+height);
   for(const layer of [track,edge,fill,mark])layer.setAttribute("d",path);
   edge.style.strokeWidth=stroke+"px";fill.style.strokeWidth=inside+"px";mark.style.strokeWidth=markWidth+"px";mark.style.strokeDasharray=(12*scale)+" "+(10*scale);
   // The original ribbon is painted above a short, tangent underlap.
   // This avoids a vertical overpainting edge at the engraving boundary.
   clip.setAttribute("width",String(Math.max(0,art.end.x+2)));clip.setAttribute("height",String(height));
   const artLength=landscape.getTotalLength()*scale,transition=Math.min(56,(art.end.x-center)/4);
   for(const [layer,original,target,key] of [[edge,34*scale,stroke,"edge"],[fill,24*scale,inside,"fill"],[mark,2.2*scale,markWidth,"mark"]]){
    if(target>original&&transition>2){
     svg.querySelector("#route-widen-"+key+" path").setAttribute("d",wideningClip(track,artLength,transition,original,target,height));
     layer.setAttribute("clip-path","url(#route-widen-"+key+")");
    }else layer.removeAttribute("clip-path");
   }
   terminal.setAttribute("cx",String(center));terminal.setAttribute("cy",String(finish));terminal.setAttribute("r",String((stroke+inside)/4));terminal.style.strokeWidth=(stroke-inside)/2+"px";
   const length=track.getTotalLength();
   const radius=turnRadius(art,center,rail.width);
   const verticalLength=Math.max(0,finish-baseline-radius);
   const vehicleWidth=parseFloat(getComputedStyle(van).width);
   const vehicleRadius=Math.hypot(vehicleWidth,vehicleWidth*54/110)/2+2;
   geometry=createScrollMapping({length,verticalLength,maxScroll,viewportHeight:window.innerHeight,originY:y0+window.scrollY,vehicleRadius,pointAt:d=>track.getPointAtLength(d)});
   el.dataset.viewport=window.innerWidth+"x"+window.innerHeight;
   el.dataset.ready="true";el.dataset.mobile=String(window.matchMedia("(max-width:760px)").matches);el.dataset.clearance=String(line.top-y0-baseline-stroke/2);
  }
  function update(){
   frame=0;if(!active)return;if(dirty||!geometry)measure();if(!geometry)return;
   const {length,maxScroll}=geometry,scroll=window.scrollY;
   // Firefox may expose a fractional last scroll offset against an integer scrollHeight.
   const remaining=maxScroll-scroll;
   const atEnd=remaining>=-.5&&remaining<=.5;
   const distance=reduced.matches?0:distanceAtScroll(geometry,atEnd?maxScroll:scroll),p=track.getPointAtLength(distance),before=track.getPointAtLength(Math.max(0,distance-1)),after=track.getPointAtLength(Math.min(length,distance+1));
   const angle=Math.atan2(after.y-before.y,after.x-before.x)*180/Math.PI;
   van.style.setProperty("--van-x",p.x+"px");van.style.setProperty("--van-y",p.y+"px");van.style.setProperty("--van-angle",angle+"deg");van.style.setProperty("--van-flip","1");
   van.dataset.position=distance===0?"hero":distance===length?"end":"travel";van.dataset.distance=String(distance);van.dataset.settled="true";van.dataset.scroll=String(scroll);
  }
  function schedule(){if(active&&started&&!frame)frame=requestAnimationFrame(update);}
  function resize(){dirty=true;schedule();}
  function start(){if(!active||started)return;started=true;clearTimeout(timer);if(idle&&window.cancelIdleCallback)window.cancelIdleCallback(idle);resize();}
  function onScroll(){if(!started)start();else schedule();}
  function afterLoad(){if(!active||started)return;if(window.requestIdleCallback)idle=window.requestIdleCallback(start,{timeout:1500});else timer=window.setTimeout(start,1500);}
  const observer=new ResizeObserver(resize);[hero,main,footer].forEach(n=>observer.observe(n));
  window.addEventListener("scroll",onScroll,{passive:true});window.addEventListener("resize",resize);reduced.addEventListener("change",schedule);
  document.fonts.ready.then(()=>{if(active)resize();});
  if(document.readyState==="complete")afterLoad();else window.addEventListener("load",afterLoad,{once:true});
  return()=>{active=false;cancelAnimationFrame(frame);clearTimeout(timer);if(idle&&window.cancelIdleCallback)window.cancelIdleCallback(idle);observer.disconnect();window.removeEventListener("load",afterLoad);window.removeEventListener("scroll",onScroll);window.removeEventListener("resize",resize);reduced.removeEventListener("change",schedule);};
 },[]);
 return <div className="route-progress" ref={ref} aria-hidden="true">
  <svg className="route-continuation" focusable="false" width="100%" height="100%" fill="none"><defs><clipPath id="route-continuation-clip"><rect x="0" y="0" width="0" height="0"/></clipPath>{["edge","fill","mark"].map(key=><clipPath id={"route-widen-"+key} key={key}><path/></clipPath>)}</defs><path data-road-track="" stroke="none"/><g clipPath="url(#route-continuation-clip)"><path data-road-edge=""/><path data-road-fill=""/><path data-road-marking=""/><circle data-road-terminal=""/></g></svg>
  <VanDrawing className="route-van"/>
 </div>;
}
