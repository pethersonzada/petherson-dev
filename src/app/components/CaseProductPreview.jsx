"use client";
import {useState} from "react";
import StaticImage from "./StaticImage";
import {caseImage} from "../data/caseImages";
import {bevansPreviewSizes,bevansPreviewSrcSet} from "./bevansPreviewImages.mjs";
export default function CaseProductPreview({images,slug,en=false}){
 const mobile=slug==="bevans",face=slug==="face-recognition";
 const [index,setIndex]=useState(0);
 const [name,caption]=images[index];
 const companion=mobile?images[index===0?4:(index+1)%images.length]:null;
 const image=caseImage(name,mobile),companionImage=companion?caseImage(companion[0],true):null;
 const format=mobile?"Android":face?(index===0?"Web":"Desktop"):(en?"Web interface":"Interface web");
 const move=delta=>setIndex(i=>(i+delta+images.length)%images.length);
 return <figure className={"case-product-preview"+(mobile?" case-product-mobile":"")}>
  <div className="case-preview-stage"><StaticImage {...image} alt={caption} loading="eager" fetchPriority="high" responsiveSrcSet={mobile?bevansPreviewSrcSet(image.src):undefined} sizes={mobile?bevansPreviewSizes(image):"(max-width:759px) calc(100vw - 32px), 1040px"}/>{companion&&<div className="case-preview-companion"><StaticImage {...companionImage} alt={companion[1]} loading="lazy" responsiveSrcSet={bevansPreviewSrcSet(companionImage.src)} sizes={bevansPreviewSizes(companionImage,true)}/></div>}</div>
  <div className="case-preview-toolbar">{!face&&<span className="case-preview-format">{format}</span>}{face&&<div className="case-preview-devices" role="group" aria-label={en?"Interface type":"Tipo de interface"}><button type="button" aria-pressed={index===0} onClick={()=>setIndex(0)}>Web</button><button type="button" aria-pressed={index!==0} onClick={()=>setIndex(1)}>Desktop</button></div>}<label className="case-preview-picker"><span className="sr-only">{en?"Select screen":"Selecionar tela"}</span><select value={index} onChange={e=>setIndex(Number(e.target.value))}>{images.map(([n,t],i)=><option value={i} key={n}>{String(i+1).padStart(2,"0")} · {t}</option>)}</select></label><button type="button" aria-label={en?"Previous screen":"Tela anterior"} onClick={()=>move(-1)}>←</button><button type="button" aria-label={en?"Next screen":"Próxima tela"} onClick={()=>move(1)}>→</button></div>
  <figcaption aria-live="polite">{index+1}/{images.length} · {caption}</figcaption><noscript><a href={caseImage(name,mobile).src}>{en?"Open original screenshot":"Abrir captura original"}</a></noscript>
 </figure>;
}
