"use client";
import {useEffect,useRef,useState} from "react";
import CatalogProjectCard from "./CatalogProjectCard";
import {allTechnologies,matchesCase,normalizeSearch} from "../data/caseTechnologies.mjs";
import "../project-editorial.css";
const primary=["Java","Python","TypeScript","JavaScript","React","Spring Boot","FastAPI"];
export default function CaseFilter({cases,en=false}){
 const [query,setQuery]=useState(""),[selected,setSelected]=useState([]);
 const term=normalizeSearch(query),visible=cases.filter(p=>matchesCase(p,query,selected)),grid=useRef(null);
 const clear=()=>{setQuery("");setSelected([]);};
 const toggle=technology=>setSelected(old=>old.includes(technology)?old.filter(t=>t!==technology):[...old,technology]);
 const chip=t=><button key={t} type="button" className="technology-chip" aria-pressed={selected.includes(t)} onClick={()=>toggle(t)}>{t}</button>;
 useEffect(()=>{
  if(matchMedia("(prefers-reduced-motion: reduce)").matches||!("IntersectionObserver" in window)||!grid.current)return;
  const observer=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){entry.target.dataset.revealed="true";observer.unobserve(entry.target);}},{threshold:.12});
  grid.current.querySelectorAll(".editorial-catalog-card").forEach(card=>observer.observe(card));
  return()=>observer.disconnect();
 },[selected,term]);
 return <div className="case-filter">
  <div className="editorial-search">
   <label className="case-search-field"><span className="sr-only">{en?"Search case studies":"Buscar estudos de caso"}</span><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></svg><input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder={en?"Search by project or technology":"Buscar projeto ou tecnologia"}/></label>
   <button className="search-clear" type="button" onClick={clear} disabled={!query&&!selected.length}>{en?"Clear filters":"Limpar filtros"}</button>
  </div>
  <div className="technology-filter" role="group" aria-label={en?"Filter by technology":"Filtrar por tecnologia"}>{primary.map(chip)}
   <details className="technology-more"><summary>{en?"More technologies":"Mais tecnologias"}{selected.filter(t=>!primary.includes(t)).length>0&&<span> · {selected.filter(t=>!primary.includes(t)).length}</span>}</summary><div className="technology-extra">{allTechnologies.filter(t=>!primary.includes(t)).map(chip)}</div></details>
  </div>
  <p className="filter-count" role="status">{visible.length} {en?(visible.length===1?"case study found":"case studies found"):(visible.length===1?"estudo de caso encontrado":"estudos de caso encontrados")}</p>
  {visible.length?<div className="grid editorial-catalog-grid" ref={grid} key={selected.join("|")+"|"+term}>{visible.map(p=><CatalogProjectCard key={p.slug} project={p} en={en}/>)}</div>:<div className="empty-state editorial-empty"><p>{en?"No projects match these filters. Try another technology or reset the search.":"Nenhum estudo de caso corresponde aos filtros. Experimente outra tecnologia ou reinicie a busca."}</p><button type="button" onClick={clear}>{en?"Show all projects":"Mostrar todos os projetos"}</button></div>}
 </div>;
}
