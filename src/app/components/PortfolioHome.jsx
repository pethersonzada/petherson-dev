import Link from "next/link";
import ResumeDownload from "./ResumeDownload";
import {ProjectCard} from "./Projects";
import Trajectory from "./Trajectory";
import CopyEmail from "./CopyEmail";
import { CONTACT_EMAIL } from "../data/contact.mjs";
import { projectsWithPublicCi } from "../data/publicCi.mjs";
import {origin} from "../data/site";
import {RoadEngraving} from "./RoadArtwork";

const featured=["bevans","devproof","marketplace-de-servicos"];
function GougeDivider(){return <svg className="gouge-divider" aria-hidden="true" focusable="false" viewBox="0 0 540 12" preserveAspectRatio="none"><path d="M0 4 35 2 61 4 93 1 118 4 161 2 188 5 220 1 252 4 281 2 318 4 350 1 381 4 417 2 452 5 480 1 512 4 540 2V9L508 7 480 11 452 8 418 11 381 8 350 10 318 7 281 10 252 8 220 11 188 8 161 10 118 7 93 11 61 8 35 10 0 8Z" fill="var(--home-wine)"/><rect width="540" height="12" fill="url(#rota-earth-cuts)"/></svg>}
const skills=["Java","Spring Boot","TypeScript","React","React Native","Next.js","PostgreSQL","Git","Docker","Playwright"];

export default function PortfolioHome({projects,en=false}){
 const prefix=en?"/en":"";
 const ciCount=projectsWithPublicCi(projects).length;
 const schema={"@context":"https://schema.org","@type":"Person","@id":origin+"/#person",name:"Miguel Petherson Silva",jobTitle:en?"Junior full-stack developer":"Desenvolvedor Full Stack Júnior",url:origin,sameAs:["https://github.com/pethersonzada","https://www.linkedin.com/in/pethersonzada"]};
 return <>
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
  <section className="hero career-hero rota-home editorial-hero">
   <div className="route-hero-copy">
    <p className="kicker hero-eyebrow">{en?"Junior Full-Stack Developer":"Desenvolvedor Full Stack Júnior"} <span className="hero-location">• {en?"Pernambuco, Brazil":"Pernambuco, Brasil"}</span></p>
    <h1>Miguel Petherson</h1>
    <p className="lead">{en?"I built BeVans to organize university van trips.":"Criei o BeVans para organizar viagens de van universitária."}</p>
    <p className="hero-stack-line">React Native · Java · Spring Boot · TypeScript</p>
    <p className="hero-ci-line"><Link prefetch={false} href={prefix+"/projetos#ci-publico"}>{en?`Public CI on ${ciCount} of ${projects.length} projects`:`CI público em ${ciCount} de ${projects.length} projetos`}</Link></p>
    <div className="actions"><Link prefetch={false} className="button primary" href="#projetos">{en?"View projects":"Ver projetos"}</Link><ResumeDownload en={en} compact/></div>
    <div id="contato" className="hero-contact"><a href={"mailto:"+CONTACT_EMAIL} data-evento="email_click">{CONTACT_EMAIL}</a><CopyEmail en={en}/></div>
    <div className="route-profile-links"><a data-evento="github_click" href="https://github.com/pethersonzada">GitHub</a><a data-evento="linkedin_click" href="https://www.linkedin.com/in/pethersonzada/">LinkedIn</a></div>
   </div>
   <div className="career-profile route-engraving-panel" aria-hidden="true"><figure className="road-engraving"><RoadEngraving/></figure></div>
  </section>
  <section id="projetos" className="route-projects" aria-labelledby="projects-title">
   <GougeDivider/>
   <h2 id="projects-title" className="route-index">{en?"Projects":"Projetos"}</h2>
   <div className="grid">{featured.map(slug=>projects.find(p=>p.slug===slug)).filter(Boolean).map(p=><ProjectCard key={p.slug} project={p} en={en} route/>)}</div>
   <div className="route-catalog-end"><Link className="textlink" prefetch={false} href={prefix+"/projetos"}>{en?"View all 6 projects":"Ver os 6 projetos"}</Link></div>
  </section>
  <section id="sobre" className="route-about">
   <GougeDivider/>
   <h2>{en?"About me and timeline":"Sobre mim e trajetória"}</h2>
   <p>{en
     ?"I developed the BeVans Android app, Spring Boot API, and web dashboard. BeVans began as an academic team project. I was responsible for the architecture, end-to-end development, and CI and deployment infrastructure."
     :"Desenvolvi o app Android, a API em Spring Boot e o painel web do BeVans. O projeto nasceu em equipe acadêmica. Fui responsável pela arquitetura, pelo desenvolvimento de ponta a ponta e pela infraestrutura de CI e deploy."}</p>
   <p>{en
     ?"Validated class creation and a round-trip route across two Android emulators using test accounts and simulated GPS. Field GPS testing is still pending."
     :"Validei a criação de turma e uma viagem de ida e volta em dois emuladores Android, com contas de teste e GPS simulado. O teste de GPS em campo está pendente."} <a href="https://github.com/pethersonzada/bevans-frontend/blob/3fabc1a/docs/validacao-turma-guiada.md">{en?"Emulator validation record":"Registro da validação em emuladores"}</a>.</p>
   <p>{en?"BeVans backend · ":"Backend do BeVans · "}<Link prefetch={false} href={prefix+"/projetos/bevans#evidencias"}>{en?"1,615 passing test runs on Dec 8, 2026":"1.615 execuções de teste aprovadas em 08/12/2026"}</Link>.</p>
   <p>{en
     ?"I also built DevProof, which uses public repositories to create resumes with references to code and documentation."
     :"Também desenvolvi o DevProof, que usa repositórios públicos para montar currículos com referências ao código e à documentação."}</p>
   <p>{en
     ?"I study Systems Analysis and Development at UNINASSAU Caruaru and work as an apprentice in the receiving department at Novo Atacarejo, where I covered IT support."
     :"Estudo Análise e Desenvolvimento de Sistemas na UNINASSAU Caruaru e sou jovem aprendiz no recebimento do Novo Atacarejo, onde fiz cobertura de suporte em TI."}</p>
   <p className="home-skills"><strong>{en?"Technologies:":"Tecnologias:"}</strong> {skills.join(" · ")}</p>
   <Trajectory en={en}/>
  </section>
 </>;
}
