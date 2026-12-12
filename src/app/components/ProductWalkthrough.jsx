"use client";
import {useState} from "react";
import {ProductScreen} from "./ProductArtwork";
import {productExperience} from "../data/productExperience";
export default function ProductWalkthrough({project,en=false}){
 const {steps}=productExperience(project.slug,en),[active,setActive]=useState(0),step=steps[active];
 return <section className="walkthrough" aria-labelledby="walkthrough-title"><div className="walkthrough-head"><div><p className="experience-label">{en?"Guided walkthrough":"Percurso guiado"}</p><h2 id="walkthrough-title">{project.slug==="bevans"?(en?"Follow the trip":"Acompanhe a viagem"):(en?"From repository to resume":"Do repositório ao currículo")}</h2></div><p>{en?"Explore actual product screenshots. This is a guided illustration, not a live session or API connection.":"Explore capturas reais do produto. Esta é uma demonstração guiada, sem sessão ativa ou conexão à API."}</p></div>
 <div className="walkthrough-controls" role="group" aria-label={en?"Choose a step":"Escolha uma etapa"}>{steps.map((s,i)=><button key={s.title} type="button" aria-pressed={i===active} onClick={()=>setActive(i)}><span>{String(i+1).padStart(2,"0")}</span>{s.title}</button>)}</div>
 <div className="walkthrough-stage" data-product={project.slug}><div className="walkthrough-images" key={active}>{step.images.map(name=><ProductScreen key={name} name={name} project={project} sizes={project.slug==="bevans"?"(max-width: 600px) 36vw, (max-width: 900px) 24vw, 240px":"(max-width: 760px) 78vw, 720px"}/>)}</div><div className="walkthrough-copy" aria-live="polite"><h3>{step.title}</h3><p>{step.text}</p><button type="button" onClick={()=>setActive((active+1)%steps.length)}>{en?"Next step":"Próxima etapa"} ↗</button></div></div>
 </section>;
}
