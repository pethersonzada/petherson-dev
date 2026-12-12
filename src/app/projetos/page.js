import PublicCiEvidence from "../components/PublicCiEvidence";
import Link from "next/link";
import { cases } from "../data/cases";
import { projetos } from "../data/projetos";
import { pageMeta } from "../data/site";
import Catalogo from "../components/Catalogo";
import CaseFilter from "../components/CaseFilter";
export const metadata = pageMeta(
  "Projetos | Miguel Petherson",
  "Cases de desenvolvimento fullstack e catálogo de projetos de dados, interfaces e automação.",
  "/projetos",
);
export default function Projetos() {
  return (
    <div className="rota-catalog project-editorial-catalog">
      <Link href="/">← Início</Link>
      <h1>Projetos</h1>
      <p className="lead">Explore as aplicações, tecnologias e decisões de implementação que demonstram minha experiência prática em desenvolvimento.</p>
      <section>
        <h2>Estudos de caso</h2>
        <CaseFilter cases={cases} />
      </section>
      <PublicCiEvidence projects={cases}/>
      <section className="secondary-projects"><details><summary><h2>Outros projetos</h2></summary><Catalogo projetos={projetos} /></details></section>
    </div>
  );
}
