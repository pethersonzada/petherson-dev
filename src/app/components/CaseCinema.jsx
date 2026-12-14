"use client";
import {useState,useId} from "react";
import {ProductScreen} from "./ProductArtwork";
export default function CaseCinema({project,en=false,steps}){
 const [active,setActive]=useState(0),id=useId(),step=steps[active],slug=project.slug;
 return <section className="case-cinema" data-cinema={slug} aria-label={en?"Product walkthrough":"Percurso do produto"}>
 <div className="cinema-reel" role="group" aria-label={en?"Choose a scene":"Escolher uma cena"}>{steps.map((s,i)=><button key={s.title} type="button" aria-pressed={active===i} aria-controls={id} onClick={()=>setActive(i)}><span aria-hidden="true">{String(i+1).padStart(2,"0")}</span>{s.title}</button>)}</div>
 <div className="cinema-scene" id={id}>
 <div className="cinema-visual" key={active}>{step.images.map(name=><figure key={name}><ProductScreen project={project} name={name} sizes="(max-width: 760px) 88vw, 1000px"/><figcaption>{project.images.find(([file])=>file===name)?.[1]}</figcaption></figure>)}</div>
 <div className="cinema-copy" aria-live="polite"><h2>{step.title}</h2><p>{step.text}</p><button type="button" onClick={()=>setActive((active+1)%steps.length)}>{en?"Next scene":"Próxima cena"} <span aria-hidden="true">↗</span></button></div>
 </div><p className="cinema-disclaimer">{en?"Actual product screenshots. Guided illustration, not a live session.":"Capturas reais do produto. Demonstração guiada, sem sessão ativa."}</p>
 </section>;
}
