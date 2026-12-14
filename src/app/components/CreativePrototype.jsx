"use client";
import {useState} from "react";
import {assetPath} from "../data/assetPath";
import {productExperience,productOrder} from "../data/productExperience";
import {ProductScreen} from "./ProductArtwork";
import {CONTACT_EMAIL} from "../data/contact.mjs";
import "./creative-prototypes.css";
const labels={oficina:"Oficina aberta",palco:"Palco",contraponto:"Contraponto"};
export default function CreativePrototype({projects,variant,en=false}){
 const ordered=productOrder.map(slug=>projects.find(p=>p.slug===slug)).filter(Boolean),prefix=en?"/en":"";
 const [opened,setOpened]=useState({}),[arranged,setArranged]=useState(false);
 const href=p=>assetPath(prefix+"/projetos/"+p.slug+"/");
 const shot=(p,i=0)=> <ProductScreen project={p} name={productExperience(p.slug,en).cover[i]} sizes="(max-width: 700px) 90vw, 720px"/>;
 const name=<h1 className="cp-name">Miguel Petherson<span>.</span></h1>;
 const info=<p className="cp-role">{en?"Junior full-stack developer · Pernambuco, Brazil":"Desenvolvedor Full Stack Júnior · Pernambuco, Brasil"}</p>;
 const copy=<p>{en?"Systems Analysis and Development student and qualified Computer Networks technician. I develop web and mobile applications, APIs and databases, with experience in IT support.":"Estudante de Análise e Desenvolvimento de Sistemas e técnico em Redes de Computadores. Desenvolvo aplicações web e mobile, APIs e bancos de dados, com experiência em suporte em TI."}</p>;
 const title=p=><a href={href(p)}>{p.name} <span aria-hidden="true">↗</span></a>;
 return <div className={"creative-prototype cp-"+variant}>
 <nav className="cp-nav" aria-label={en?"Prototype navigation":"Navegação dos protótipos"}><span>{labels[variant]}</span><a href={assetPath(prefix+"/projetos/")}>{en?"Projects":"Projetos"}</a><a href={assetPath(prefix+"/curriculo/")}>{en?"Resume":"Currículo"}</a><a href={assetPath((en?"":"/en")+"/laboratorio/"+variant+"/")}>{en?"PT":"EN"}</a></nav>
 {variant==="oficina"&&<>
 <header className="cp-work-head">{name}{info}<p>{en?"Six products. Open the workbench.":"Seis produtos. Abra a bancada."}</p><button type="button" aria-pressed={arranged} onClick={()=>setArranged(v=>!v)}>{arranged?(en?"Scatter":"Espalhar"):(en?"Arrange the work":"Organizar a bancada")}</button></header>
 <section className={"cp-workbench"+(arranged?" is-arranged":"")} aria-label={en?"Project workbench":"Bancada de projetos"}>{ordered.map((p,i)=><article key={p.slug} style={{"--i":i}} className={"cp-object cp-object-"+i}>
 <div className="cp-object-image">{shot(p)}</div><div className="cp-object-label">{title(p)}<button type="button" aria-expanded={!!opened[p.slug]} onClick={()=>setOpened(v=>({...v,[p.slug]:!v[p.slug]}))}>{opened[p.slug]?"−":"+"}<span className="cp-sr">{en?" Project notes":" Notas do projeto"} {p.name}</span></button></div>
 {opened[p.slug]&&<p className="cp-object-notes">{productExperience(p.slug,en).summary}</p>}</article>)}</section></>}
 {variant==="palco"&&<>
 <header className="cp-stage-head"><div>{name}{info}</div><div className="cp-stage-emblem" aria-hidden="true"><svg viewBox="0 0 200 200"><path d="M10 100 60 10 100 100 140 10 190 100 140 190 100 100 60 190Z" fill="currentColor"/></svg></div><a href="#cp-films">{en?"Enter the work":"Entrar nos projetos"} ↓</a></header>
 <section id="cp-films" className="cp-films" aria-label={en?"Project films":"Filmes dos projetos"}>{ordered.map((p,i)=><article className="cp-film" key={p.slug} style={{"--i":i}}><div className="cp-film-title"><span>{productExperience(p.slug,en).kind}</span><h2>{title(p)}</h2><p>{productExperience(p.slug,en).summary}</p></div><div className="cp-film-image">{shot(p)}<div className="cp-film-shutter" aria-hidden="true"/></div><a className="cp-film-enter" href={href(p)}>{en?"Open case":"Abrir projeto"} ↗</a></article>)}</section></>}
 {variant==="contraponto"&&<>
 <header className="cp-counter-head"><div>{name}{info}</div><svg className="cp-counter-symbol" aria-hidden="true" viewBox="0 0 200 160"><path fill="currentColor" d="M0 0h64v64h72V0h64v160h-64V96H64v64H0z"/><circle cx="100" cy="80" r="22" fill="var(--cp-bg)"/></svg></header>
 <section className="cp-score" aria-label={en?"Project compositions":"Composições de projetos"}>{ordered.map((p,i)=><article key={p.slug} className="cp-score-row" data-open={!!opened[p.slug]} style={{"--i":i}}><div className="cp-score-name"><span className="cp-score-number">{String(i+1).padStart(2,"0")}</span><h2>{title(p)}</h2><button type="button" aria-expanded={!!opened[p.slug]} onClick={()=>setOpened(v=>({...v,[p.slug]:!v[p.slug]}))}>{opened[p.slug]?(en?"Close":"Fechar"):(en?"Unfold":"Desdobrar")} <span aria-hidden="true">{opened[p.slug]?"−":"+"}</span></button></div><div className="cp-score-image">{shot(p)}<div className="cp-score-companion">{shot(p,1)}</div></div><p className="cp-score-text">{productExperience(p.slug,en).summary}</p></article>)}</section></>}
 <footer className="cp-end"><div>{copy}</div><div><a href={"mailto:"+CONTACT_EMAIL}>{CONTACT_EMAIL}</a><a href="https://github.com/pethersonzada">GitHub ↗</a><a href="https://www.linkedin.com/in/pethersonzada/">LinkedIn ↗</a><a href={assetPath(prefix+"/curriculo/")}>{en?"Resume":"Currículo"} ↗</a></div></footer>
 </div>;
}
