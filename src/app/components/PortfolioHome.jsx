import Link from "next/link";
import ResumeDownload from "./ResumeDownload";
import {ProjectCard} from "./Projects";
import Trajectory from "./Trajectory";
import CopyEmail from "./CopyEmail";
import { CONTACT_EMAIL } from "../data/contact.mjs";
import {origin} from "../data/site";
import {RoadEngraving} from "./RoadArtwork";

const featured=["bevans","devproof","marketplace-de-servicos"];
function GougeDivider(){return <svg className="gouge-divider" aria-hidden="true" focusable="false" viewBox="0 0 540 12" preserveAspectRatio="none"><path d="M0 4 35 2 61 4 93 1 118 4 161 2 188 5 220 1 252 4 281 2 318 4 350 1 381 4 417 2 452 5 480 1 512 4 540 2V9L508 7 480 11 452 8 418 11 381 8 350 10 318 7 281 10 252 8 220 11 188 8 161 10 118 7 93 11 61 8 35 10 0 8Z" fill="var(--home-wine)"/><rect width="540" height="12" fill="url(#rota-earth-cuts)"/></svg>}

export default function PortfolioHome({projects,en=false}){
 const prefix=en?"/en":"";
 const schema={"@context":"https://schema.org","@type":"Person","@id":origin+"/#person",name:"Miguel Petherson Silva",jobTitle:en?"Junior full-stack developer":"Desenvolvedor Full Stack Júnior",url:origin,sameAs:["https://github.com/pethersonzada","https://www.linkedin.com/in/pethersonzada"]};
 return <>
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
  <section className="hero career-hero rota-home editorial-hero">
   <div className="route-hero-copy">
    <p className="kicker hero-eyebrow">{en?"Junior Full-Stack Developer":"Desenvolvedor Full Stack Júnior"} <span className="hero-location">• {en?"Pernambuco, Brazil":"Pernambuco, Brasil"}</span></p>
    <h1>Miguel Petherson</h1>
    <p className="hero-stack-line">React Native · Java · Spring Boot · TypeScript</p>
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
   <p>{en?"I study Systems Analysis and Development and am a qualified Computer Networks technician, with a focus on full-stack development.":"Sou estudante de Análise e Desenvolvimento de Sistemas e técnico em Redes de Computadores, com foco em desenvolvimento full stack."}</p>
   <p>{en?"I develop web and mobile applications, working with interfaces, APIs and databases. I also have experience in IT support.":"Desenvolvo aplicações web e mobile, trabalhando com interfaces, APIs e bancos de dados. Também tenho experiência com suporte em TI."}</p>
   <Trajectory en={en}/>
  </section>
 </>;
}
