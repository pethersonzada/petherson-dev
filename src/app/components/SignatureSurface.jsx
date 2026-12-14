"use client";
import {useRef,useEffect,useState} from "react";
// An original ruled surface, generated from a continuous parametric sheet.
// Native SVG retains a complete still composition without script or motion.
function mesh(phase){
 const rows=[];
 for(let j=0;j<19;j++){
 const v=j/18;
 let d="";
 for(let i=0;i<=90;i++){
 const u=i/90,t=u*Math.PI*2;
 const x=80+u*850+Math.sin(t*1.5+phase+v*2)*55;
 const y=220+(v-.5)*190*Math.cos(t*.65+phase*.25)+Math.sin(t+phase+v*1.7)*100;
 d+=(i?"L":"M")+x.toFixed(2)+" "+y.toFixed(2)+" ";
 }
 rows.push(d);
 }
 return rows;
}
export default function SignatureSurface({en=false}){
 const [phase,setPhase]=useState(0),ref=useRef(null),target=useRef(0),value=useRef(0),frame=useRef(0);
 useEffect(()=>()=>cancelAnimationFrame(frame.current),[]);
 function animate(){
 frame.current=0;value.current+=(target.current-value.current)*.18;setPhase(value.current);
 if(Math.abs(target.current-value.current)>.005)frame.current=requestAnimationFrame(animate);
 }
 function change(n){target.current=n;if(matchMedia("(prefers-reduced-motion: reduce)").matches){value.current=n;setPhase(n);return;}if(!frame.current)frame.current=requestAnimationFrame(animate);}
 return <figure className="studio-surface" ref={ref} onPointerMove={e=>{if(e.pointerType!=="mouse")return;const r=ref.current.getBoundingClientRect();change((e.clientX-r.left)/r.width*2-1);}} onPointerLeave={()=>change(0)}>
 <svg viewBox="0 0 1010 440" role="img" aria-label={en?"Interactive ruled surface":"Superfície regrada interativa"} preserveAspectRatio="xMidYMid meet">
 {mesh(phase).map((d,i)=><path key={i} d={d} fill="none" stroke="currentColor" strokeWidth={i===0||i===18?3:1.3} opacity={.38+i/30}/>)}
 </svg><figcaption><label>{en?"Shape":"Forma"} <input aria-label={en?"Change surface shape":"Alterar forma da superfície"} type="range" min="-1" max="1" step=".02" value={Math.max(-1,Math.min(1,phase))} onChange={e=>change(Number(e.target.value))}/></label></figcaption>
 </figure>;
}
