"use client";
import {useEffect,useRef,useState} from "react";
import {useRouter} from "next/navigation";
import Link from "next/link";
import ThemeSwitch from "./ThemeSwitch";
import { assetPath } from "../data/assetPath";
const normalize=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
export default function QuickNavDialog({en=false,home,pt,english,projects,onClose}){
 const router=useRouter(),dialog=useRef(null),input=useRef(null);
 const [query,setQuery]=useState(""),[active,setActive]=useState(0);
 const prefix=en?"/en":"";
 const items=[
  {label:en?"Home":"Início",href:home},{label:en?"All projects":"Todos os projetos",href:prefix+"/projetos"},
  ...projects.map(p=>({label:p.name,href:prefix+"/projetos/"+p.slug,keywords:p.stack.join(" ")})),
  ...projects.filter(p=>!["devproof","rm-control","face-capture"].includes(p.slug)).map(p=>({label:p.name+" · "+(en?"API reference":"Documentação da API"),href:prefix+"/projetos/"+p.slug+"#api"})),
  {label:en?"About me":"Sobre mim",href:home+"#sobre"},
  {label:en?"Contact":"Contato",href:home+"#contato"},{label:en?"View Resume":"Ver currículo",href:prefix+"/curriculo"},
  {label:en?"Download Resume PDF":"Baixar currículo PDF",href:en?"/Miguel-Petherson-Resume.pdf":"/Miguel-Petherson-Curriculo.pdf",download:true},
  {label:en?"Switch to Portuguese":"Mudar para inglês",href:en?pt:english,language:en?"pt-BR":"en"}
 ];
 const visible=items.filter(p=>normalize(p.label+" "+(p.keywords||"")).includes(normalize(query.trim())));
 function close(){dialog.current.close();}
 function restore(){onClose();}
 function activate(item){
  if(!item)return;
  if(item.language){try{localStorage.setItem("portfolio:language",item.language);}catch{}}
  close();
  if(item.download){const a=document.createElement("a");a.href=assetPath(item.href);a.download="";a.dataset.evento="resume_download";document.body.append(a);a.click();a.remove();return;}
  router.push(item.href);
 }
 useEffect(()=>{const d=dialog.current;if(!d.open)d.showModal();input.current.focus();},[]);
 return <><dialog ref={dialog} className="quick-dialog" aria-labelledby="quick-title" onClose={restore} onClick={e=>{if(e.target===dialog.current)close();}}>
  <div className="quick-inner"><div className="quick-top"><h2 id="quick-title">{en?"Quick navigation":"Navegação rápida"}</h2><button type="button" onClick={close}>{en?"Close":"Fechar"} ×</button></div>
   <div className="quick-menu" hidden={Boolean(query.trim())}>
   <div className="quick-menu-links" role="navigation" aria-label={en?"Main menu":"Menu principal"}>
    <Link prefetch={false} href={prefix+"/projetos"} onClick={close}>{en?"Projects":"Projetos"}</Link>
    <Link prefetch={false} href={home+"#sobre"} onClick={close}>{en?"About":"Sobre"}</Link>
    <Link prefetch={false} href={prefix+"/curriculo"} onClick={close}>{en?"Resume":"Currículo"}</Link>
    <a href="#contato" data-evento="contact_click" onClick={close}>{en?"Contact":"Contato"}</a>
   </div>
   <div className="quick-menu-controls"><div className="language-switch" role="group" aria-label={en?"Language":"Idioma"}><Link prefetch={false} href={pt} lang="pt-BR" aria-label="PT Português" aria-current={!en?"true":undefined} onClick={()=>{try{localStorage.setItem("portfolio:language","pt-BR");}catch{}close();}}>PT</Link><Link prefetch={false} href={english} lang="en" aria-label="EN English" aria-current={en?"true":undefined} onClick={()=>{try{localStorage.setItem("portfolio:language","en");}catch{}close();}}>EN</Link></div><ThemeSwitch en={en}/></div>
  </div>
 <label className="quick-search">{en?"Search pages, projects and actions":"Buscar páginas, projetos e ações"}<input ref={input} type="search" value={query} onChange={e=>{setQuery(e.target.value);setActive(0);}} onKeyDown={e=>{
   if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();if(visible.length)setActive(i=>(i+(e.key==="ArrowDown"?1:-1)+visible.length)%visible.length);}
   if(e.key==="Enter"){e.preventDefault();activate(visible[active]);}
  }} placeholder={en?"Example: Java or Resume":"Ex.: Java ou currículo"}/></label>
  {<><p className={"quick-count"+(!query.trim()?" quick-unfiltered":"")} aria-live="polite">{visible.length} {en?"results":"resultados"}</p><div className={"quick-results"+(!query.trim()?" quick-unfiltered":"")}>{visible.map((p,i)=><button key={p.href} type="button" data-active={active===i} onClick={()=>activate(p)}>{p.label}<span aria-hidden="true">↗</span></button>)}</div></>}
  <p className="quick-hint">{en?"Use arrow keys and Enter, or Tab to navigate. Esc closes.":"Use as setas e Enter ou Tab para navegar. Esc fecha."}</p></div>
 </dialog></>;
}
