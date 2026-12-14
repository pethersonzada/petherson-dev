"use client";
import {useId,useState} from "react";
import {assetPath} from "../data/assetPath";
import {productExperience} from "../data/productExperience";
import ProductArtwork from "./ProductArtwork";
const points=[[8,70],[23,32],[42,52],[58,12],[76,43],[92,76]];
const line="M8 70 C14 70 17 32 23 32 S35 52 42 52 S51 12 58 12 S69 43 76 43 S86 76 92 76";
export default function LivingProjectIndex({projects,en=false}){
 const [active,setActive]=useState(0),panel=useId(),selected=projects[active];
 if(!selected)return null;
 const info=productExperience(selected.slug,en),href=assetPath((en?"/en":"")+"/projetos/"+selected.slug+"/");
 return <div className="living-index territory">
 <div className="living-index-top"><span>{en?"Explore my work":"Explore meus projetos"}</span><span>{String(active+1).padStart(2,"0")} / {String(projects.length).padStart(2,"0")}</span></div>
 <div className="living-index-body">
 <div className="living-index-controls territory-route" role="group" aria-label={en?"Choose a project":"Escolher projeto"}>
 <svg className="territory-line" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d={line} pathLength="100" className="territory-track"/><path d={line} pathLength="100" className="territory-trace" style={{strokeDasharray:((active+1)/projects.length*100)+" 100"}}/></svg>
 {projects.map((p,i)=><button key={p.slug} type="button" aria-pressed={active===i} aria-controls={panel} onClick={()=>setActive(i)} style={{"--station-x":points[i][0]+"%","--station-y":points[i][1]+"%"}}><span className="living-index-number" aria-hidden="true">{String(i+1).padStart(2,"0")}</span><span>{p.name}</span></button>)}
 </div>
 <a id={panel} className="intro-preview living-index-preview" href={href}>
 <div key={selected.slug} className="living-index-frame"><ProductArtwork project={selected} en={en} eager={active===0}/></div>
 <div className="living-index-caption"><span>{info.kind}</span><strong>{selected.name}</strong><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M5 19 19 5M5 5h14v14"/></svg></div>
 </a></div></div>;
}
