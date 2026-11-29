import Image from "./components/StaticImage";
import Trajectory from "./components/Trajectory";
import Evidence from "./components/Evidence";
import GithubActivity from "./components/GithubActivity";
import ResumeDownload from "./components/ResumeDownload";
import Link from "next/link";
import { cases } from "./data/cases";
import { pageMeta, origin } from "./data/site";
import { ProjectCard } from "./components/Projects";
export const revalidate = 3600;
export const metadata = pageMeta(
  "Desenvolvedor Fullstack",
  "Conheça Miguel Petherson e seus projetos de aplicações web, mobile e APIs, com código, telas reais e decisões técnicas.",
  "/",
);
const schema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": origin + "/#person",
  jobTitle: "Desenvolvedor full stack",
  name: "Miguel Petherson Silva",
  url: origin,
  sameAs: [
    "https://github.com/pethersonzada",
    "https://www.linkedin.com/in/pethersonzada",
  ],
};
export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <section className="hero">
        <div>
          <p className="kicker hero-eyebrow"><span aria-hidden="true"/> Miguel Petherson Silva</p>
          <h1>
            Desenvolvedor <em>full stack.</em>
          </h1>
          <p className="lead">
            Construo aplicações web, mobile e APIs com Java, Spring Boot, React e Next.js. Busco uma oportunidade como desenvolvedor para contribuir com produtos reais e evoluir em equipe.
          </p>
          <div className="actions">
            <a className="button primary" href="#projetos">
              Conhecer meu trabalho ↓
            </a>
            <a className="button" data-evento="contact_click" href="#contato">
              Conversar sobre uma vaga
            </a>
            <Link prefetch={false} className="button resume-cta" href="/curriculo">Currículo →</Link>
            <ResumeDownload/>
          </div>
          <div className="hero-proof" aria-label="Portfólio em números"><div><strong>{cases.length}</strong><span>estudos de caso</span></div><div><strong>Web + mobile</strong><span>aplicações e APIs</span></div><div><strong>Código aberto</strong><span>repositórios disponíveis</span></div></div>
          <div className="hero-stack" aria-label="Principais tecnologias"><span>Java</span><span>Spring Boot</span><span>React Native</span><span>Next.js</span><span>Python</span></div>
        </div>
        <aside className="profile-card" aria-label="Perfil de Miguel Petherson">
          <div className="profile-photo" role="img" aria-label="Foto de perfil de Miguel Petherson"><span aria-hidden="true">MP</span></div>
          <div><p className="kicker">Aberto a oportunidades em desenvolvimento</p><h2>Miguel Petherson</h2><p>Estudante de Análise e Desenvolvimento de Sistemas · UNINASSAU</p></div>
          <div className="profile-links"><a data-evento="github_click" href="https://github.com/pethersonzada">GitHub ↗</a><a data-evento="linkedin_click" href="https://www.linkedin.com/in/pethersonzada/">LinkedIn ↗</a></div>
        </aside>
      </section>
      <section className="flagship" aria-labelledby="flagship-title">
        <div className="flagship-copy"><p className="kicker">Projeto em destaque / 01</p><h2 id="flagship-title">BeVans</h2><p className="lead">Um ecossistema para organizar o transporte por vans.</p><p>Aplicativo Android, plataforma web, API Java e assistente de suporte. Desenvolvimento técnico de ponta a ponta, apresentado na faculdade em novembro de 2026.</p><ul className="project-tags flagship-tags"><li>React Native</li><li>Spring Boot</li><li>PostgreSQL</li><li>Next.js</li></ul><div className="actions"><Link prefetch={false} className="button primary" href="/projetos/bevans">Explorar o projeto →</Link><Link prefetch={false} className="button" href="/projetos/bevans#demonstracao">Ver demonstração</Link><a className="button" data-evento="demo_click" href="https://bevans-webapp.vercel.app/">Visitar plataforma ↗</a></div></div>
        <Link prefetch={false}
          className="feature"
          href="/projetos/bevans"
          aria-labelledby="destaque-bevans"
        >
          <div className="devices">
            <Image
              src="/cases/revisao.webp"
              width={355}
              height={770}
              sizes="(max-width: 760px) 34vw, 180px"
              alt="Revisão dos dados de uma turma no Android"
            />
            <Image
              src="/cases/rotas.webp"
              width={355}
              height={770}
              sizes="(max-width: 600px) 34vw, 180px"
              alt="Busca de rotas públicas no Android"
            />
          </div>
          <div className="featureCaption" id="destaque-bevans">
            <strong>BeVans</strong>
            <span>Explorar case ↗</span>
          </div>
        </Link>
      </section>
      <section id="projetos">
        <p className="kicker section-index">02 / Projetos</p>
        <div className="heading">
          <h2>Projetos selecionados</h2>
          <Link prefetch={false} href="/projetos">Catálogo completo →</Link>
        </div>
        <div className="grid">
          {cases.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </section>
      <section className="recruiter-quick" aria-labelledby="recruiter-title">
        <p className="kicker">Perfil técnico</p>
        <h2 id="recruiter-title">Da interface à API.</h2>
        <div className="recruiter-grid">
          <article><span className="kicker">01 / Backend</span><h3>Java e Spring Boot</h3><p>APIs, regras de negócio e integração com aplicações clientes.</p><Link prefetch={false} href="/projetos/bevans">Ver aplicação prática →</Link></article>
          <article><span className="kicker">02 / Frontend</span><h3>React e Next.js</h3><p>Interfaces web e mobile, fluxos de navegação e consumo de APIs.</p><a href="https://bevans-webapp.vercel.app/" data-evento="demo_click">Abrir plataforma →</a></article>
          <article><span className="kicker">03 / Engenharia</span><h3>Python e testes</h3><p>Separação de responsabilidades, automação e tratamento de falhas.</p><Link prefetch={false} href="/projetos/helpdesk-ti">Ver estudo de caso →</Link></article>
        </div>
      </section>
      <Evidence/>
      <GithubActivity/>
      <section id="servicos">
        <p className="kicker section-index">03 / Colaboração</p>
        <h2>Como posso contribuir com sua equipe</h2>
        <div className="rows">
          {[
            [
              "Aplicações web e mobile",
              "Transformo etapas de trabalho em telas de cadastro, consulta e acompanhamento para sua equipe ou seus clientes.",
            ],
            [
              "Integrações de sistemas",
              "Conecto interfaces, APIs e bancos de dados para que uma informação registrada em uma etapa chegue à próxima.",
            ],
            [
              "Sites institucionais",
              "Organizo serviços, projetos e canais de contato em páginas que funcionam no celular e no computador.",
            ],
          ].map(([title, body]) => (
            <div key={title}>
              <h3>{title}</h3>
              <p>{body}</p>
            </div>
          ))}
        </div>
        <p>
          Busco trabalhar em equipe, entender requisitos, implementar soluções e aprender com revisão de código e feedback técnico.
        </p>
        <a className="textlink" data-evento="service_interest" href="#contato">
          Conversar sobre oportunidades →
        </a>
      </section>
      <section id="sobre">
        <p className="kicker section-index">04 / Sobre</p>
        <h2>Sobre mim</h2>
        <p className="lead">
          Sou Miguel Petherson, estudante de Análise e Desenvolvimento de
          Sistemas na UNINASSAU Caruaru. Trabalho da interface às regras que
          decidem o que cada pessoa pode consultar ou alterar.
        </p>
        <p>
          No <Link prefetch={false} href="/projetos/bevans">BeVans</Link>, integro mobile, mapas
          e API Java. No <Link prefetch={false} href="/projetos/helpdesk-ti">HelpDesk TI</Link>,
          uso Python para separar serviços e testar falhas. Meu{" "}
          <Link prefetch={false} href="/projetos">catálogo</Link> também reúne experimentos de
          análise de dados e automação.
        </p>
        <div className="skill-grid">{[["Backend","Java · Spring Boot · Python · FastAPI"],["Frontend e mobile","React · Next.js · React Native · Expo"],["Dados e infraestrutura","PostgreSQL · SQL · Firebase · Docker · Oracle Cloud"]].map(([title,body])=><article key={title}><h3>{title}</h3><p>{body}</p></article>)}</div>
      </section>
      <Trajectory/>

    </>
  );
}
