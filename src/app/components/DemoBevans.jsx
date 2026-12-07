"use client";
import Image from "next/image";
import { assetPath } from "../data/assetPath";
import { useState } from "react";

const steps = [
  {image:"revisao", title:"Planejar a turma", detail:"O motorista confere turno, capacidade e trajeto antes de criar uma turma."},
  {image:"turma", title:"Confirmar a criação", detail:"O aplicativo confirma a turma de teste criada e registra sua operação."},
  {image:"rotas", title:"Consultar rotas públicas", detail:"O passageiro pode consultar o catálogo e filtrar rotas disponíveis."},
];
export default function DemoBevans({en=false}) {
  const [index,setIndex]=useState(0);
  const list=en?[{image:"revisao",title:"Plan the group",detail:"The driver checks the shift, capacity and route before creating a group."},{image:"turma",title:"Confirm creation",detail:"The app confirms the test group and records its operation."},{image:"rotas",title:"Browse public routes",detail:"Passengers can browse and filter available routes."}]:steps;
  const step=list[index];
  return <section className="demo-section" aria-labelledby="demo-title" id="demonstracao">
    <div className="demo-intro"><p className="kicker">{en?"Guided demonstration":"Demonstração guiada"}</p><h2 id="demo-title">{en?"Inside BeVans":"BeVans por dentro"}</h2><p>{en?"Explore three actual Android screens from testing. This is not a live session.":"Explore três telas reais do aplicativo Android. Esta sequência usa capturas da homologação; não é uma execução ao vivo."}</p></div>
    <div className="demo-stage">
      <div className="demo-device"><Image key={step.image} src={assetPath("/cases/"+step.image+".webp")} width={355} height={770} sizes="220px" alt={step.title}/></div>
      <div className="demo-copy">
        <p className="kicker">{en?"Step":"Etapa"} {index+1} {en?"of":"de"} {list.length}</p>
        <div aria-live="polite" aria-atomic="true"><h3>{step.title}</h3><p>{step.detail}</p></div>
        <div className="demo-tabs" role="group" aria-label={en?"Demonstration steps":"Etapas da demonstração"}>{list.map((s,i)=><button key={s.image} aria-pressed={i===index} onClick={()=>setIndex(i)} type="button">{String(i+1).padStart(2,"0")} {s.title}</button>)}</div>
        <div className="actions"><button type="button" disabled={index===0} onClick={()=>setIndex(i=>i-1)}>{en?"← Previous":"← Anterior"}</button><button type="button" disabled={index===list.length-1} onClick={()=>setIndex(i=>i+1)}>{en?"Next →":"Próxima →"}</button></div>
        <a className="textlink" data-evento="demo_click" href="https://bevans-webapp.vercel.app/">{en?"Explore the web platform ↗":"Conhecer a plataforma web ↗"}</a>
      </div>
    </div>
  </section>;
}
