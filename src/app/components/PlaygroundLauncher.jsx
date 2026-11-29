"use client";
import {useState} from "react";
import dynamic from "next/dynamic";
const Playground=dynamic(()=>import("./ApiPlayground"),{loading:()=> <p aria-live="polite">…</p>});
export default function PlaygroundLauncher({slug,en=false}){const [open,setOpen]=useState(false);if(slug==="marketplace-de-servicos"||slug==="face-recognition")return null;return <section id="playground" className="technical-panel"><p className="kicker">HTTP / Sandbox</p><h2>{en?"API playground":"Playground de API"}</h2><p>{en?"Explore verified contract shapes without connecting to production.":"Explore contratos verificados sem conectar à produção."}</p><button type="button" aria-expanded={open} onClick={()=>setOpen(v=>!v)}>{open?(en?"Close playground":"Fechar playground"):(en?"Open playground":"Abrir playground")}</button>{open&&<Playground slug={slug} en={en}/>}</section>;}
