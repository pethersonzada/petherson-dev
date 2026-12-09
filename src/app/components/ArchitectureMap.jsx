"use client";
import {useState} from "react";
import {architecture} from "../data/architecture";
import SystemBoard from "./SystemBoard";
const layouts={
 bevans:[[0,0],[1,0],[1,1],[1,2],[0,2],[2,0]],
 "helpdesk-ti":[[1,0],[1,1],[0,2],[1,2],[2,2]],
 "face-recognition":[[0,0],[2,0],[0,1],[2,1],[0,2]],
 "marketplace-de-servicos":[[1,0],[1,1],[1,2],[1,3]],
 devproof:[[1,0],[1,1],[1,2]],
 "rm-control":[[1,0],[1,1],[1,2]]
};
export default function ArchitectureMap({slug,en=false}){
 const model=architecture[slug],[active,setActive]=useState(0);
 if(!model)return null;
 const name=n=>n[0].includes(" / ")?n[0].split(" / ")[en?1:0]:n[0];
 const current=model.nodes[active],linked=[active,...model.edges.filter(e=>e.includes(active)).flat()];
 return <section id="arquitetura" className="architecture-section editorial-system" aria-labelledby="architecture-title">
  <h2 id="architecture-title">{en?"Interactive architecture":slug==="bevans"?"Arquitetura do BeVans":"Arquitetura interativa"}</h2>
  <p>{en?"Select a component directly on the diagram to follow its connections and responsibilities.":"Selecione um componente no diagrama para acompanhar suas conexões e responsabilidades."}</p>
  <SystemBoard nodes={model.nodes.map(n=>({label:name(n)}))} positions={layouts[slug]} edges={model.edges} active={linked} onSelect={setActive} selected={active} label={en?"Architecture components":"Componentes da arquitetura"}/>
  <div className="architecture-detail system-detail" aria-live="polite" aria-atomic="true"><p className="kicker">{current[1]}</p><h3>{name(current)}</h3><p>{current[en?3:2]}</p><h4>{en?"Decision and trade-off":"Decisão e trade-off"}</h4><p>{current[en?5:4]}</p></div>
 </section>;
}
