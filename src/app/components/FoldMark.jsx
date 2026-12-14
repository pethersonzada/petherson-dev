"use client";
import {useState,useId} from "react";
// A single continuous folded strip: original geometry, no external asset.
const ribbon=(phase)=>{
 const points=[];
 for(let i=0;i<=144;i++){const t=i/144*Math.PI*2;const r=116+31*Math.cos(3*t+phase);const x=250+r*Math.cos(t),y=236+r*.78*Math.sin(t);const z=58*Math.sin(2*t+phase);const w=48+15*Math.cos(2*t);const a=t+Math.PI/2;points.push({x,y:y+z*.42,z,ax:Math.cos(a)*w*.25,ay:Math.sin(a)*w*.58+w*.65});}
 return points.slice(0,-1).map((p,i)=>{const q=points[i+1];return {d:"M"+(p.x-p.ax)+","+(p.y-p.ay)+" L"+(q.x-q.ax)+","+(q.y-q.ay)+" L"+(q.x+q.ax)+","+(q.y+q.ay)+" L"+(p.x+p.ax)+","+(p.y+p.ay)+" Z",z:(p.z+q.z)/2,shade:Math.round(50+40*Math.sin(i/144*Math.PI*4+phase))};}).sort((a,b)=>a.z-b.z);
};
export default function FoldMark({en=false}){
 const [phase,setPhase]=useState(0),id=useId();
 return <figure className="fold-mark"><svg viewBox="0 0 500 470" role="img" aria-labelledby={id}><title id={id}>{en?"A continuous folded ribbon, an interactive graphic":"Uma fita contínua dobrada, um gráfico interativo"}</title><ellipse cx="250" cy="407" rx="120" ry="13" fill="#0c0c18" opacity=".12"/>{ribbon(phase).map((p,i)=><path key={i} d={p.d} fill={"hsl(248 78% "+p.shade+"%)"} stroke={"hsl(248 78% "+p.shade+"%)"} strokeWidth=".7"/>)}</svg><figcaption><span>{en?"Form / transformation":"Forma / transformação"}</span><label>{en?"Twist":"Torcer"} <input type="range" min="0" max="6.28" step=".02" value={phase} onChange={e=>setPhase(Number(e.target.value))}/></label></figcaption></figure>;
}
