"use client";
import {useEffect,useRef} from "react";
import {VanDrawing} from "./RoadArtwork";
import {projectEngravingPath,connectRoad,createScrollMapping,distanceAtScroll,turnRadius,ribbonSamples,joinRibbon} from "../data/roadGeometry.mjs";
export default function RoadProgress(){
 const ref=useRef(null);
 useEffect(()=>{
  const el=ref.current,hero=el?.closest(".rota-home"),main=hero?.closest("main");
  const landscape=hero?.querySelector("[data-landscape-road]"),channel=main?.querySelector(".route-channel"),footer=document.querySelector("body > footer"),contact=hero?.querySelector(".route-profile-links"),divider=main?.querySelector(".route-index");
  if(!el||!hero||!main||!landscape||!channel||!footer||!contact||!divider)return;
  const svg=el.querySelector("svg"),track=svg.querySelector("[data-road-track]"),edge=svg.querySelector("[data-road-edge]"),fill=svg.querySelector("[data-road-fill]"),mark=svg.querySelector("[data-road-marking]"),artTrack=svg.querySelector("[data-road-engraving-track]"),van=el.querySelector(".route-van");
  const reduced=window.matchMedia("(prefers-reduced-motion: reduce)");
  let frame=0,idle=0,timer=0,started=false,dirty=true,active=true,geometry=null,signature="";
  function measure(){
   if(window.matchMedia("(max-width:759px)").matches){geometry=null;signature="";dirty=false;delete el.dataset.ready;el.dataset.mobile="true";return;}
   const bounds=hero.getBoundingClientRect(),rail=channel.getBoundingClientRect(),foot=footer.getBoundingClientRect(),copy=contact.getBoundingClientRect(),line=divider.getBoundingClientRect(),matrix=landscape.getScreenCTM();
   if(!matrix||!bounds.width||!rail.width)return;
   const x0=bounds.left,y0=bounds.top,width=bounds.width,height=foot.bottom-y0,scale=Math.hypot(matrix.a,matrix.b);
   const origin={x:x0,y:y0},art=projectEngravingPath(landscape.getAttribute("d"),matrix,origin);
   const originalEdge=projectEngravingPath(hero.querySelector("[data-landscape-edge]").getAttribute("d"),matrix,origin).path;
   const originalFill=projectEngravingPath(hero.querySelector("[data-landscape-fill]").getAttribute("d"),matrix,origin).path;
   const center=rail.left+rail.width/2-x0,stroke=Math.max(14,34*scale),inside=Math.max(10,24*scale),markWidth=Math.max(.85,2.2*scale);
   const vehicleWidth=parseFloat(getComputedStyle(van).width);
   const vehicleRadius=Math.hypot(vehicleWidth,vehicleWidth*54/110)/2+2;
   // Keep the existing desktop approach. On the stacked layout, align the
   // horizontal segment with the engraving exit whenever the clear band allows it.
   const middle=(copy.bottom+line.top)/2-y0,guard=Math.max(stroke/2,vehicleRadius)+4;
   const minY=copy.bottom-y0+guard,maxY=line.top-y0-guard;
   const baseline=window.matchMedia("(max-width:999px)").matches&&minY<=maxY?Math.max(minY,Math.min(maxY,art.end.y)):middle;
   const finish=foot.top-y0+foot.height/2;
   const maxScroll=Math.max(0,document.documentElement.scrollHeight-window.innerHeight);
   const next=[width,height,center,stroke,baseline,finish,maxScroll,window.innerHeight,art.path].join("|");
   dirty=false;
   if(next===signature&&geometry)return;
   signature=next;
   const path=connectRoad(art,center,baseline,finish,rail.width);
   el.style.width=width+"px";el.style.height=height+"px";
   svg.setAttribute("viewBox","0 0 "+width+" "+height);
   track.setAttribute("d",path);mark.setAttribute("d",path);artTrack.setAttribute("d",art.path);
   const artLength=artTrack.getTotalLength(),length=track.getTotalLength(),radius=turnRadius(art,center,rail.width);
   const verticalLength=Math.max(0,finish-baseline-radius);
   const samples=ribbonSamples(track,art.end,artLength,length,verticalLength);
   // Paint a short parking end beyond the anchor, using the same final normal.
   // The centreline, dash phase, scroll mapping and arrival position are unchanged.
   const tail=Math.max(0,Math.min(vehicleWidth/2+3-inside/2,height-finish-stroke/2-2));
   if(tail>0&&verticalLength>0){const last=samples.at(-1);samples.push({...last,d:last.d+tail,y:last.y+tail});}
   // The transition is sized by the actual projected end widths and the desired
   // width, with room to settle before the lateral turn. No fixed underlap.
   const transition=Math.max(1,Math.min(length-verticalLength-artLength,Math.max(2*stroke,5*Math.max(stroke-34*scale,inside-24*scale))));
   edge.setAttribute("d",joinRibbon(originalEdge,art.end,samples,stroke,transition));
   fill.setAttribute("d",joinRibbon(originalFill,art.end,samples,inside,transition));
   edge.dataset.roadWidth=String(stroke);fill.dataset.roadWidth=String(inside);
   // One uninterrupted dash sequence beginning at the original horizon.
   mark.style.strokeWidth=markWidth+"px";mark.style.strokeDasharray=(12*scale)+" "+(10*scale);
   geometry=createScrollMapping({length,verticalLength,maxScroll,viewportHeight:window.innerHeight,originY:y0+window.scrollY,vehicleRadius,pointAt:d=>track.getPointAtLength(d)});
   el.dataset.viewport=window.innerWidth+"x"+window.innerHeight;
   el.dataset.ready="true";el.dataset.mobile="false";el.dataset.clearance=String(line.top-y0-baseline-stroke/2);
  }
  function update(){
   frame=0;if(!active)return;if(dirty||!geometry)measure();if(!geometry)return;
   const {length,maxScroll}=geometry,scroll=window.scrollY;
   // Firefox may expose a fractional last scroll offset against an integer scrollHeight.
   const remaining=maxScroll-scroll;
   const atEnd=remaining>=-.5&&remaining<=.5;
   const distance=reduced.matches?0:distanceAtScroll(geometry,atEnd?maxScroll:scroll),p=track.getPointAtLength(distance),before=track.getPointAtLength(Math.max(0,distance-1)),after=track.getPointAtLength(Math.min(length,distance+1));
   const dx=after.x-before.x,dy=after.y-before.y;
   const angle=Math.atan2(dy,dx)*180/Math.PI;
   // The artwork is mirrored once in its own viewBox. Rotate relative to its
   // left-facing local axis, independently of the geometric heading.
   const visualAngle=Math.atan2(-dy,-dx)*180/Math.PI;
   van.style.setProperty("--van-x",p.x+"px");van.style.setProperty("--van-y",p.y+"px");van.style.setProperty("--van-angle",angle+"deg");van.style.setProperty("--van-visual-angle",visualAngle+"deg");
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
  <svg className="route-continuation" focusable="false" width="100%" height="100%" fill="none"><path data-road-track="" stroke="none"/><path data-road-engraving-track="" stroke="none"/><path data-road-edge=""/><path data-road-fill=""/><path data-road-marking=""/></svg>
  <VanDrawing className="route-van" mirrored/>
 </div>;
}
