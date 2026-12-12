"use client";
import {useState} from "react";
import Link from "next/link";
import {allTechnologies,matchesCase} from "../data/caseTechnologies.mjs";

const primary=["Java","Python","TypeScript","JavaScript","React","Spring Boot","FastAPI"];
export default function CaseFilter({cases,en=false}){
 const [query,setQuery]=useState(""),[selected,setSelected]=useState([]);
 const visible=cases.filter(p=>matchesCase(p,query,selected));
 const clear=()=>{setQuery("");setSelected([]);};
 const toggle=technology=>setSelected(old=>old.includes(technology)?old.filter(t=>t!==technology):[...old,technology]);
 const chip=t=><button key={t} type="button" className="technology-chip" aria-pressed={selected.includes(t)} onClick={()=>toggle(t)}>{t}</button>;
 return <div className="case-filter">
  <div className="editorial-search">
   <label className="case-search-field"><span className="sr-only">{en?"Search case studies":"Buscar estudos de caso"}</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></svg><input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder={en?"Search by project or technology":"Buscar projeto ou tecnologia"}/></label>
   <button className="search-clear" type="button" onClick={clear} disabled={!query&&!selected.length}>{en?"Clear filters":"Limpar filtros"}</button>
  </div>
  <div className="technology-filter" role="group" aria-label={en?"Filter by technology":"Filtrar por tecnologia"}>{primary.map(chip)}
   <details className="technology-more"><summary>{en?"More technologies":"Mais tecnologias"}{selected.filter(t=>!primary.includes(t)).length>0&&<span> · {selected.filter(t=>!primary.includes(t)).length}</span>}</summary><div className="technology-extra">{allTechnologies.filter(t=>!primary.includes(t)).map(chip)}</div></details>
  </div>
  <p className="filter-count" role="status">{visible.length} {en?(visible.length===1?"case study found":"case studies found"):(visible.length===1?"estudo de caso encontrado":"estudos de caso encontrados")}</p>
  {visible.length?<div className="grid editorial-catalog-grid">{visible.map(p=><article className="search-project" data-product={p.slug} key={p.slug}><h3><Link prefetch={false} href={(en?"/en":"")+"/projetos/"+p.slug}>{p.name}</Link></h3><p>{p.summary}</p></article>)}</div>:<div className="empty-state editorial-empty"><p>{en?"No projects match these filters. Try another technology or reset the search.":"Nenhum estudo de caso corresponde aos filtros. Experimente outra tecnologia ou reinicie a busca."}</p><button type="button" onClick={clear}>{en?"Show all projects":"Mostrar todos os projetos"}</button></div>}
 </div>;
}
