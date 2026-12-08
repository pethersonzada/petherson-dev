import Link from "next/link";
import ResumeDownload from "./ResumeDownload";
import {ProjectCard} from "./Projects";
import Trajectory from "./Trajectory";
import {origin} from "../data/site";
import {RoadEngraving} from "./RoadArtwork";
import EngravingMotion from "./EngravingMotion";
import ProjectStampMotion from "./ProjectStampMotion";

const featured=["bevans","devproof","marketplace-de-servicos"];
function GougeDivider(){return <svg className="gouge-divider" aria-hidden="true" focusable="false" viewBox="0 0 540 12" preserveAspectRatio="none"><path d="M0 4 35 2 61 4 93 1 118 4 161 2 188 5 220 1 252 4 281 2 318 4 350 1 381 4 417 2 452 5 480 1 512 4 540 2V9L508 7 480 11 452 8 418 11 381 8 350 10 318 7 281 10 252 8 220 11 188 8 161 10 118 7 93 11 61 8 35 10 0 8Z" fill="var(--home-wine)"/><rect width="540" height="12" fill="url(#rota-earth-cuts)"/></svg>}
const skills=["Java","Spring Boot","TypeScript","React","React Native","Next.js","PostgreSQL","Git","Docker","Playwright"];

export default function PortfolioHome({projects,en=false}){
 const prefix=en?"/en":"";
 const schema={"@context":"https://schema.org","@type":"Person","@id":origin+"/#person",name:"Miguel Petherson Silva",jobTitle:en?"Junior full-stack developer":"Desenvolvedor Full Stack Júnior",url:origin,sameAs:["https://github.com/pethersonzada","https://www.linkedin.com/in/pethersonzada"]};
 return <>
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
  <section className="hero career-hero rota-home editorial-hero">
   <div className="route-hero-copy">
    <p className="kicker hero-eyebrow">{en?"Junior Full-Stack Developer":"Desenvolvedor Full Stack Júnior"} <span className="hero-location">• {en?"Pernambuco, Brazil":"Pernambuco, Brasil"}</span></p>
    <h1>Miguel Petherson</h1>
    <p className="lead">{en?"I build Android apps, APIs and web systems with Java, Spring Boot and TypeScript.":"Desenvolvo apps Android, APIs e sistemas web com Java, Spring Boot e TypeScript."}</p>
    <div className="actions"><Link prefetch={false} className="button primary" href="#projetos">{en?"View projects":"Ver projetos"}</Link><ResumeDownload en={en} compact/></div>
    <div className="route-profile-links"><a data-evento="github_click" href="https://github.com/pethersonzada">GitHub</a><a data-evento="linkedin_click" href="https://www.linkedin.com/in/pethersonzada/">LinkedIn</a></div>
   </div>
   <div className="career-profile route-engraving-panel" aria-hidden="true"><figure className="road-engraving"><RoadEngraving/></figure></div>
   <EngravingMotion/>
  </section>
  <section id="projetos" className="route-projects" aria-labelledby="projects-title">
   <GougeDivider/>
   <h2 id="projects-title" className="route-index">{en?"Projects":"Projetos"}</h2>
   <div className="grid">{featured.map(slug=>projects.find(p=>p.slug===slug)).filter(Boolean).map(p=><ProjectCard key={p.slug} project={p} en={en} route/>)}</div>
   <ProjectStampMotion/>
   <div className="route-catalog-end"><Link className="textlink" prefetch={false} href={prefix+"/projetos"}>{en?"View all 6 projects":"Ver os 6 projetos"}</Link></div>
  </section>
  <section id="sobre" className="route-about">
   <GougeDivider/>
   <h2>{en?"About me and timeline":"Sobre mim e trajetória"}</h2>
   <p>{en?"I study Systems Analysis and Development and work as an apprentice, with 30 days of IT support coverage.":"Estudo Análise e Desenvolvimento de Sistemas e trabalho como jovem aprendiz, com 30 dias de cobertura em TI."}</p>
   <p className="home-skills"><strong>{en?"Technologies:":"Tecnologias:"}</strong> {skills.join(" · ")}</p>
   <Trajectory en={en}/>
  </section>
 </>;
}
