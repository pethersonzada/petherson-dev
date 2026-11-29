"use client";
import {useEffect,useRef,useState} from "react";
import {useRouter} from "next/navigation";
const normalize=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
export default function QuickNav({en=false,home,pt,english,projects}){
 const router=useRouter(),dialog=useRef(null),trigger=useRef(null),input=useRef(null),previous=useRef(null);
 const [query,setQuery]=useState(""),[active,setActive]=useState(0),[opened,setOpened]=useState(false);
 const prefix=en?"/en":"";
 const items=[
  {label:en?"Home":"Início",href:home},{label:en?"All projects":"Todos os projetos",href:prefix+"/projetos"},
  ...projects.map(p=>({label:p.name,href:prefix+"/projetos/"+p.slug,keywords:p.stack.join(" ")})),
  ...projects.map(p=>({label:p.name+" · "+(en?"API reference":"Documentação da API"),href:prefix+"/projetos/"+p.slug+"#api"})),
  {label:en?"About me":"Sobre mim",href:home+"#sobre"},{label:en?"Collaboration":"Colaboração",href:home+"#servicos"},
  {label:en?"Contact":"Contato",href:home+"#contato"},{label:en?"View Resume":"Ver currículo",href:prefix+"/curriculo"},
  {label:en?"Download Resume PDF":"Baixar currículo PDF",href:en?"/Miguel-Petherson-Resume.pdf":"/Miguel-Petherson-Curriculo.pdf",download:true},
  {label:en?"Switch to Portuguese":"Mudar para inglês",href:en?pt:english,language:en?"pt-BR":"en"}
 ];
 const visible=items.filter(p=>normalize(p.label+" "+(p.keywords||"")).includes(normalize(query.trim())));
 function open(){if(dialog.current.open)return;previous.current=document.activeElement;setQuery("");setActive(0);setOpened(true);dialog.current.showModal();input.current.focus();}
 function close(){dialog.current.close();}
 function restore(){setOpened(false);(previous.current?.isConnected?previous.current:trigger.current)?.focus();}
 function activate(item){
  if(!item)return;
  if(item.language){try{localStorage.setItem("portfolio:language",item.language);}catch{}}
  close();
  if(item.download){const a=document.createElement("a");a.href=item.href;a.download="";a.dataset.evento="resume_download";document.body.append(a);a.click();a.remove();return;}
  router.push(item.href);
 }
 useEffect(()=>{
  function shortcut(e){if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();if(dialog.current.open)dialog.current.close();else open();}}
  window.addEventListener("keydown",shortcut);return()=>window.removeEventListener("keydown",shortcut);
 },[]);
 return <><button ref={trigger} type="button" className="quick-trigger" onClick={open} aria-haspopup="dialog" aria-keyshortcuts="Control+K Meta+K" title={en?"Quick navigation (Ctrl+K / Cmd+K)":"Navegação rápida (Ctrl+K / Cmd+K)"} aria-label={en?"Quick navigation (Ctrl K)":"Navegação rápida (Ctrl K)"}><svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="10" cy="10" r="6"/><path d="m15 15 6 6"/></svg></button>
 <dialog ref={dialog} className="quick-dialog" aria-labelledby="quick-title" onClose={restore} onClick={e=>{if(e.target===dialog.current)close();}}>
  <div className="quick-inner"><div className="quick-top"><h2 id="quick-title">{en?"Quick navigation":"Navegação rápida"}</h2><button type="button" onClick={close}>{en?"Close":"Fechar"} ×</button></div>
  <label className="quick-search">{en?"Search pages, projects and actions":"Buscar páginas, projetos e ações"}<input ref={input} type="search" value={query} onChange={e=>{setQuery(e.target.value);setActive(0);}} onKeyDown={e=>{
   if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();if(visible.length)setActive(i=>(i+(e.key==="ArrowDown"?1:-1)+visible.length)%visible.length);}
   if(e.key==="Enter"){e.preventDefault();activate(visible[active]);}
  }} placeholder={en?"Example: Java or Resume":"Ex.: Java ou currículo"}/></label>
  {opened&&<><p className="quick-count" aria-live="polite">{visible.length} {en?"results":"resultados"}</p><div className="quick-results">{visible.map((p,i)=><button key={p.href} type="button" data-active={active===i} onClick={()=>activate(p)}>{p.label}<span aria-hidden="true">↗</span></button>)}</div></>}
  <p className="quick-hint">{en?"Use arrow keys and Enter, or Tab to navigate. Esc closes.":"Use as setas e Enter ou Tab para navegar. Esc fecha."}</p></div>
 </dialog></>;
}
