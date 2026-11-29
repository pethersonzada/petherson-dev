"use client";
import { useState } from "react";
import { ProjectCard } from "./Projects";

export default function CaseFilter({ cases, en=false }) {
  const all=en?"All":"Todos";
  const [selected, setSelected] = useState(all);
  const [query, setQuery] = useState("");
  const technologies = [all, ...new Set(cases.flatMap(p => p.stack))];
  const term = query.trim().toLocaleLowerCase("pt-BR");
  const visible = cases.filter(p => (selected === all || p.stack.includes(selected)) &&
    [p.name, p.type, p.summary, ...p.stack].join(" ").toLocaleLowerCase("pt-BR").includes(term));
  return <div className="case-filter">
    <div className="filter-controls">
      <label>{en?"Search case studies":"Buscar estudos de caso"}<input type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder={en?"E.g. Java, React, BeVans":"Ex.: Java, React, BeVans"}/></label>
      <label>{en?"Filter by technology":"Filtrar por tecnologia"}<select value={selected} onChange={e => setSelected(e.target.value)}>{technologies.map(t => <option key={t}>{t}</option>)}</select></label>
      <button type="button" onClick={() => {setQuery("");setSelected(all);}} disabled={!query && selected === all}>{en?"Clear filters":"Limpar filtros"}</button>
    </div>
    <p className="filter-count" role="status">{visible.length} {en?(visible.length===1?"case study found":"case studies found"):(visible.length === 1 ? "estudo de caso encontrado" : "estudos de caso encontrados")}</p>
    {visible.length ? <div className="grid">{visible.map(p => <ProjectCard key={p.slug} project={p} en={en}/>)}</div> : <p className="empty-state">{en?"No matching case studies. Try another technology or clear the filters.":"Nenhum estudo de caso corresponde à busca. Experimente outra tecnologia ou limpe os filtros."}</p>}
  </div>;
}
