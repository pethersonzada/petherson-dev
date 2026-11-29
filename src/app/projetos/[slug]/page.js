import ArchitectureMap from "../../components/ArchitectureMap";
import DemoBevans from "../../components/DemoBevans";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cases } from "../../data/cases";
import { pageMeta } from "../../data/site";
import ProjectGallery from "../../components/ProjectGallery";
import EngineeringLab from "../../components/EngineeringLab";
export const dynamicParams = false;
export function generateStaticParams() {
  return cases.map(({ slug }) => ({ slug }));
}
async function getCase(params) {
  const { slug } = await params;
  const p = cases.find((c) => c.slug === slug);
  if (!p) notFound();
  return p;
}
export async function generateMetadata({ params }) {
  const p = await getCase(params);
  return pageMeta(p.name, p.summary, `/projetos/${p.slug}`);
}
export default async function Case({ params }) {
  const p = await getCase(params);
  const mobile = p.slug === "bevans";
  return (
    <>
      <Link href="/projetos">← Todos os projetos</Link>
      <article className="case">
        <header>
          <p className="kicker">{p.type}</p>
          <h1>{p.name}</h1>
          <p className="lead">{p.summary}</p>
          <p className="stack">{p.stack.join(" · ")}</p>
          <div className="actions">
            {p.links.slice(0, 2).map(([label, url]) => (
              <a className="button" key={url} href={url} data-evento={new URL(url).hostname === "github.com" ? "github_click" : "demo_click"}>
                {label} ↗
              </a>
            ))}
          </div>
        </header>
        <nav className="case-navigation" aria-label="Nesta página">
          {mobile && <a href="#demonstracao">Demonstração</a>}
          <a href="#laboratorio">Fluxo interativo</a>
          <a href="#decisoes">Decisões técnicas</a>
          <a href="#telas">Telas</a>
          <a href="#arquitetura">Arquitetura</a>
          <a href="#codigo">Código</a>
        </nav>
        <ArchitectureMap slug={p.slug}/>
        {mobile&&<DemoBevans/>}
        <EngineeringLab slug={p.slug}/>
        <section id="telas">
          <h2>Telas do projeto</h2>
          <ProjectGallery images={p.images} mobile={mobile}/>
        </section>
        <div className="casebody" id="decisoes">
          <h2 className="case-story-title">Problema real, arquitetura, decisões e aprendizados</h2>
          {p.sections.map(([title, body]) => (
            <section key={title}>
              <h2>{title}</h2>
              <p>{body}</p>
            </section>
          ))}
        </div>

        <section id="codigo">
          <h2>Código e demonstração</h2>
          <div className="actions">
            {p.links.map(([label, url]) => (
              <a className="textlink" key={url} href={url} data-evento={new URL(url).hostname === "github.com" ? "github_click" : "demo_click"}>
                {label} ↗
              </a>
            ))}
          </div>
        </section>
      </article>
      <nav className="actions" aria-label="Outros estudos de caso">
        {cases
          .filter((c) => c.slug !== p.slug)
          .map((c) => (
            <Link key={c.slug} href={`/projetos/${c.slug}`}>
              {c.name} →
            </Link>
          ))}
      </nav>
    </>
  );
}
