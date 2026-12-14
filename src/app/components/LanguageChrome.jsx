"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import ThemeSwitch from "./ThemeSwitch";
import Contato from "./Contato";

export function useLanguage() {
 const path=(usePathname() || "/").replace(/\/$/, "") || "/";
 const en=path==="/en" || path.startsWith("/en/");
 const pt=en?(path.slice(3)||"/"):path;
 return {en,pt,english:pt==="/" ? "/en" : "/en"+pt,home:en?"/en":"/"};
}
export function Header(){
 const {en,pt,english,home}=useLanguage();
 const caseRoute=pt.startsWith("/projetos/");
 const [open,setOpen]=useState(false),menuButton=useRef(null),headerRef=useRef(null);
 const close=()=>setOpen(false);
 const editorialRoute=pt==="/"||pt==="/projetos"||caseRoute;
 const mobileCase=pt==="/projetos/bevans";
 function save(language){try{localStorage.setItem("portfolio:language",language);}catch{}}
 // The requested URL is authoritative, including the Portuguese home. Do not
 // force a second navigation during hydration based on a previous visit.
 useEffect(()=>{
  const language=en?"en":"pt-BR";document.documentElement.lang=language;save(language);
 },[en]);
 // The hero fills the remaining viewport, including when the mobile menu wraps.
 useEffect(()=>{
  const header=headerRef.current;if(pt!=="/"||!header)return;
  const hero=document.querySelector(".studio-opening");if(!hero)return;
  // The observer already supplies a completed layout measurement. Avoid a
  // synchronous geometry read during hydration and redundant style writes.
  let last=-1;
  const observer=new ResizeObserver(entries=>{
   const entry=entries[0],size=entry.borderBoxSize?.[0]?.blockSize??header.getBoundingClientRect().height;
   if(size===last)return;
   last=size;hero.style.setProperty("--studio-header-height",size+"px");
  });observer.observe(header,{box:"border-box"});
  return()=>{observer.disconnect();hero.style.removeProperty("--studio-header-height");};
 },[pt,en]);
 return <>
 <a className="skip" href="#conteudo">{en?"Skip to content":"Pular para o conteúdo"}</a>
 <header ref={headerRef} className={"bar wrap"+(editorialRoute?" experience-chrome":"")+(mobileCase?" experience-mobile-case":"")} data-menu-open={open} onKeyDown={event=>{if(event.key==="Escape"&&open){event.preventDefault();close();menuButton.current?.focus();}}}>
  <Link prefetch={false} className="brand" href={home} onClick={close} aria-label={en?"petherson. Miguel Petherson, home":"petherson. Miguel Petherson, início"}><svg className="brand-mark" aria-hidden="true" width="39" height="39" viewBox="0 0 64 64"><rect x="1" y="1" width="62" height="62" rx="15" fill="currentColor"/><path d="M12 45V19h7l10 14 10-14h7v26h-7V30L29 43 19 30v15Z" fill="var(--bg)"/><circle cx="53" cy="45" r="5" fill="var(--amber)"/></svg><span className="brand-name">petherson<span>.</span></span></Link>
  <button type="button" className="mobile-menu-toggle" ref={menuButton} aria-expanded={open} aria-controls="main-navigation header-preferences" onClick={()=>setOpen(v=>!v)}><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">{open?<path d="m6 6 12 12M18 6 6 18"/>:<path d="M4 8h16M4 16h16"/>}</svg><span>{open?(en?"Close":"Fechar"):"Menu"}</span></button>
  <nav id="main-navigation" aria-label={en?"Main navigation":"Principal"} onClick={event=>{if(event.target.closest("a"))close();}}>{pt==="/"?<a href="#projetos">{en?"Projects":"Projetos"}</a>:<Link prefetch={false} href={en?"/en/projetos":"/projetos"} aria-current={pt==="/projetos"||pt.startsWith("/projetos/")?"page":undefined}>{en?"Projects":"Projetos"}</Link>}{pt==="/"?<a href="#sobre">{en?"About":"Sobre"}</a>:<Link prefetch={false} href={home+"#sobre"}>{en?"About":"Sobre"}</Link>}<Link prefetch={false} href={en?"/en/curriculo":"/curriculo"} aria-current={pt==="/curriculo"?"page":undefined}>{en?"Resume":"Currículo"}</Link><a data-evento="contact_click" href="#contato">{en?"Contact":"Contato"}</a></nav>
  <div className="header-controls" id="header-preferences"><div className="language-switch" role="group" aria-label={en?"Language":"Idioma"}><Link prefetch={false} href={pt} lang="pt-BR" aria-label="PT Português" aria-current={!en?"true":undefined} onClick={()=>{save("pt-BR");close();}}>PT</Link><Link prefetch={false} href={english} lang="en" aria-label="EN English" aria-current={en?"true":undefined} onClick={()=>{save("en");close();}}>EN</Link></div><ThemeSwitch en={en}/></div>
 </header></>;
}
export function Contact(){const {en,pt}=useLanguage();return pt==="/" ? null : <Contato key={String(en)} en={en}/>;}
export function Footer(){return <footer className="wrap bar"><span>© {new Date().getFullYear()} Miguel Petherson</span><a data-evento="github_click" href="https://github.com/pethersonzada">GitHub</a></footer>;}
