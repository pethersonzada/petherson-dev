"use client";
import { useState } from "react";
export default function Catalogo({ projetos }) {
  const [filtro, selecionar] = useState("Todos");
  const [busca, setBusca] = useState("");
  const normalizar = texto => texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const termo = normalizar(busca.trim());
  const filtrados = projetos.filter(p => (filtro === "Todos" || p.grupo === filtro) && normalizar([p.nome, p.grupo, p.resumo].join(" ")).includes(termo));
  return (
    <div className="catalog-browser">
      <label className="catalog-search">Pesquisar outros projetos<input type="search" value={busca} onChange={e=>setBusca(e.target.value)} placeholder="Ex.: Python, dados, automação"/></label>
      <div
        className="actions"
        role="group"
        aria-label="Filtrar outros projetos"
      >
        {["Todos", "Dados", "Aplicações", "Automação"].map((f) => (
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
        {filtrados.length} {filtrados.length === 1 ? "projeto" : "projetos"}
      </p>
      {filtrados.length === 0 && <p className="empty-state">Nenhum projeto corresponde à busca. <button type="button" onClick={()=>{setBusca("");selecionar("Todos");}}>Limpar busca</button></p>}
      <div className="catalog-grid">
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
