"use client";
import { useId, useState } from "react";
import { architecture } from "../data/architecture";
export default function ArchitectureMap({slug, en=false}) {
 const model=architecture[slug];
 const [active,setActive]=useState(0);
 const id=useId().replace(/[^a-zA-Z0-9_-]/g,"");
 if(!model)return null;
 const face=slug==="face-recognition";
 const branching=slug==="helpdesk-ti"||face;
 const positions=face?[[0,1],[2,1],[0,2],[2,2],[0,3]]:branching?[[1,1],[1,2],[0,3],[1,3],[2,3]]:slug==="bevans"?[[1,1],[0,2],[2,2],[2,3]]:[[1,1],[1,2],[1,3],[1,4]];
 const point=i=>[positions[i][0]*100+50,positions[i][1]*76-44];
 const current=model.nodes[active];
 return <section id="arquitetura" className="architecture-section" aria-labelledby="architecture-title">
  <p className="kicker">{en?"System design":"Design de sistemas"}</p><h2 id="architecture-title">{en?"Interactive architecture":slug==="bevans"?"Arquitetura do BeVans":"Arquitetura interativa"}</h2>
  <p>{en?"Select a component to inspect its responsibility and trade-offs. The diagram represents documented behavior.":"Selecione um componente para inspecionar sua responsabilidade e os trade-offs. O diagrama representa o comportamento documentado."}</p>
  <div className="architecture-layout">
   <div className="architecture-board">
    <svg viewBox={branching||slug==="bevans"?"0 0 300 245":"0 0 300 320"} className="architecture-map" aria-hidden="true" focusable="false">
     <defs><marker id={id} markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill="currentColor"/></marker></defs>
     {model.edges.map(([a,b])=>{const [x,y]=point(a),[xx,yy]=point(b);const horizontal=y===yy;return <path key={a+"-"+b} d={horizontal?"M"+(x+(xx>x?43:-43))+" "+y+" L"+(xx+(xx>x?-43:43))+" "+yy:"M"+x+" "+(y+24)+" L"+xx+" "+(yy-24)} className={active===a||active===b?"edge active":"edge"} markerEnd={"url(#"+id+")"}/>})}
     {model.nodes.map((n,i)=>{const [x,y]=point(i);const label=n[0].includes(" / ")&&slug!=="bevans"?n[0].split(" / ")[en?1:0]:n[0];return <g key={n[0]} className={active===i?"map-node active":"map-node"} onClick={()=>setActive(i)}><rect x={x-43} y={y-23} width="86" height="46" rx="8"/><text x={x} y={y-1} textAnchor="middle">{label.length>17?label.slice(0,15)+"…":label}</text><text x={x} y={y+13} textAnchor="middle" className="node-index">{String(i+1).padStart(2,"0")}</text></g>})}
    </svg>
    <div className="architecture-controls" role="group" aria-label={en?"Architecture components":"Componentes da arquitetura"}>{model.nodes.map((n,i)=><button type="button" key={n[0]} aria-pressed={active===i} onClick={()=>setActive(i)}>{n[0].includes(" / ")&&slug!=="bevans"?n[0].split(" / ")[en?1:0]:n[0]}</button>)}</div>
   </div>
   <div className="architecture-detail" aria-live="polite" aria-atomic="true"><p className="kicker">{current[1]}</p><h3>{current[0].includes(" / ")&&slug!=="bevans"?current[0].split(" / ")[en?1:0]:current[0]}</h3><p>{current[en?3:2]}</p><h4>{en?"Decision and trade-off":"Decisão e trade-off"}</h4><p>{current[en?5:4]}</p></div>
  </div>
 </section>;
}
