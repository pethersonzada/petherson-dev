"use client";
import { useState } from "react";
import { ProjectCard } from "./Projects";

export default function CaseFilter({ cases }) {
  const [selected, setSelected] = useState("Todos");
  const [query, setQuery] = useState("");
  const technologies = ["Todos", ...new Set(cases.flatMap(p => p.stack))];
  const term = query.trim().toLocaleLowerCase("pt-BR");
  const visible = cases.filter(p => (selected === "Todos" || p.stack.includes(selected)) &&
    [p.name, p.type, p.summary, ...p.stack].join(" ").toLocaleLowerCase("pt-BR").includes(term));
  return <div className="case-filter">
    <div className="filter-controls">
      <label>Buscar estudos de caso<input type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Ex.: Java, React, BeVans"/></label>
      <label>Filtrar por tecnologia<select value={selected} onChange={e => setSelected(e.target.value)}>{technologies.map(t => <option key={t}>{t}</option>)}</select></label>
      <button type="button" onClick={() => {setQuery("");setSelected("Todos");}} disabled={!query && selected === "Todos"}>Limpar filtros</button>
    </div>
    <p className="filter-count" role="status">{visible.length} {visible.length === 1 ? "estudo de caso encontrado" : "estudos de caso encontrados"}</p>
    {visible.length ? <div className="grid">{visible.map(p => <ProjectCard key={p.slug} project={p}/>)}</div> : <p className="empty-state">Nenhum estudo de caso corresponde à busca. Experimente outra tecnologia ou limpe os filtros.</p>}
  </div>;
}
