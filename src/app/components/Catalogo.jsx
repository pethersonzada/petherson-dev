"use client";
import { useState } from "react";
export default function Catalogo({ projetos, en=false }) {
  const all=en?"All":"Todos";
  const [filtro, selecionar] = useState(all);
  const [busca, setBusca] = useState("");
  const normalizar = texto => texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const termo = normalizar(busca.trim());
  const filtrados = projetos.filter(p => (filtro === all || p.grupo === filtro) && normalizar([p.nome, p.grupo, p.resumo].join(" ")).includes(termo));
  return (
    <div className="catalog-browser">
      <label className="catalog-search">{en?"Search other projects":"Pesquisar outros projetos"}<input type="search" value={busca} onChange={e=>setBusca(e.target.value)} placeholder={en?"E.g. Python, data, automation":"Ex.: Python, dados, automação"}/></label>
      <div
        className="actions"
        role="group"
        aria-label={en?"Filter other projects":"Filtrar outros projetos"}
      >
        {(en?["All","Data","Applications","Automation"]:["Todos","Dados","Aplicações","Automação"]).map((f) => (
          <button
            type="button"
            key={f}
            aria-pressed={f === filtro}
            onClick={() => selecionar(f)}
          >
            {f}
          </button>
        ))}
      </div>
      <p className="filter-count" role="status">
        {filtrados.length} {en?(filtrados.length===1?"project":"projects"):(filtrados.length === 1 ? "projeto" : "projetos")}
      </p>
      {filtrados.length === 0 && <p className="empty-state">{en?"No matching projects. ":"Nenhum projeto corresponde à busca. "}<button type="button" onClick={()=>{setBusca("");selecionar(all);}}>{en?"Clear search":"Limpar busca"}</button></p>}
      <div className="catalog-grid editorial-secondary-list">
        {filtrados.map((p) => (
          <article key={p.nome} className="catalog-card"><span className="kicker">{p.grupo}</span>
            <h3>
              <a data-evento="github_click" href={p.url}>{p.nome} ↗</a>
            </h3>
            <p>{p.resumo}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
