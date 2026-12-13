"use client";
import {useId,useState} from "react";
import {assetPath} from "../data/assetPath";
import {productExperience,productOrder} from "../data/productExperience";
import ProductArtwork from "./ProductArtwork";

export default function LivingProjectIndex({projects,en=false}){
 const [active,setActive]=useState(0);
 const panel=useId();
 const selected=projects[active];
 if(!selected)return null;
 const info=productExperience(selected.slug,en);
 const href=assetPath((en?"/en":"")+"/projetos/"+selected.slug+"/");
 return <div className="living-index">
  <div className="living-index-top"><span>{en?"Explore my work":"Explore meus projetos"}</span><span aria-hidden="true">{String(active+1).padStart(2,"0")} / {String(projects.length).padStart(2,"0")}</span></div>
  <div className="living-index-body">
   <div className="living-index-controls" role="group" aria-label={en?"Choose a project":"Escolher projeto"}>
    {projects.map((project,i)=><button key={project.slug} type="button" aria-pressed={active===i} aria-controls={panel} onClick={()=>setActive(i)}><span className="living-index-number" aria-hidden="true">{String(productOrder.indexOf(project.slug)+1).padStart(2,"0")}</span><span>{project.name}</span><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M5 12h14m-6-6 6 6-6 6"/></svg></button>)}
   </div>
   <a id={panel} className="intro-preview living-index-preview" href={href} aria-label={(en?"Explore ":"Explorar ")+selected.name}>
    <div key={selected.slug} className="living-index-frame"><ProductArtwork project={selected} en={en} eager={active===0}/></div>
    <div className="living-index-caption"><span>{info.kind}</span><strong>{selected.name}</strong><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M5 19 19 5M5 5h14v14"/></svg></div>
   </a>
  </div>
 </div>;
}
