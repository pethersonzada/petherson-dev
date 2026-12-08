import Link from "next/link";
import ResumeDownload from "./ResumeDownload";
import {ProjectCard} from "./Projects";
import Trajectory from "./Trajectory";
import {origin} from "../data/site";
import {RoadEngraving} from "./RoadArtwork";
import RoadProgress from "./RoadProgress";

const featured=["bevans","devproof","marketplace-de-servicos"];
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
   <RoadProgress/>
  </section>
  <div className="route-channel" aria-hidden="true"/>
  <section id="projetos" className="route-projects" aria-labelledby="projects-title">
   <h2 id="projects-title" className="route-index">{en?"Projects":"Projetos"}</h2>
   <div className="grid">{featured.map(slug=>projects.find(p=>p.slug===slug)).filter(Boolean).map(p=><ProjectCard key={p.slug} project={p} en={en} route/>)}</div>
   <div className="route-catalog-end"><Link className="textlink" prefetch={false} href={prefix+"/projetos"}>{en?"View all 6 projects":"Ver os 6 projetos"}</Link></div>
  </section>
  <section id="sobre" className="route-about">
   <h2>{en?"About me":"Sobre mim"}</h2>
   <p>{en?"I study Systems Analysis and Development at UNINASSAU Caruaru. I work as an apprentice at Novo Atacarejo. I covered IT support for 30 days in Bezerros.":"Estudo Análise e Desenvolvimento de Sistemas na UNINASSAU Caruaru. Trabalho como Jovem Aprendiz no Novo Atacarejo. Fiz 30 dias de cobertura em TI em Bezerros."}</p>
   <ul className="home-skills" aria-label={en?"Technologies":"Tecnologias"}>{skills.map(t=><li key={t}>{t}</li>)}</ul>
   <Trajectory en={en}/>
  </section>
 </>;
}
