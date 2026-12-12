import Link from "next/link";
import ResumeDownload from "./ResumeDownload";
import Trajectory from "./Trajectory";
import CopyEmail from "./CopyEmail";
import {CONTACT_EMAIL} from "../data/contact.mjs";
import {origin} from "../data/site";
import {assetPath} from "../data/assetPath";
import CatalogProjectCard from "./CatalogProjectCard";
import {ProductScreen} from "./ProductArtwork";

const featured=["bevans","devproof","marketplace-de-servicos"];
export default function PortfolioHome({projects,en=false}){
 const prefix=en?"/en":"",bv=projects.find(p=>p.slug==="bevans"),dp=projects.find(p=>p.slug==="devproof");
 const schema={"@context":"https://schema.org","@type":"Person","@id":origin+"/#person",name:"Miguel Petherson Silva",jobTitle:en?"Junior full-stack developer":"Desenvolvedor Full Stack Júnior",url:origin,sameAs:["https://github.com/pethersonzada","https://www.linkedin.com/in/pethersonzada"]};
 return <div className="experience-home">
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
  <section className="home-intro" aria-label={en?"Professional profile":"Apresentação profissional"}>
   <div className="intro-top"><span>{en?"Junior Full-Stack Developer":"Desenvolvedor Full Stack Júnior"}</span><span>{en?"Pernambuco, Brazil":"Pernambuco, Brasil"}</span></div>
   <h1><span>Miguel</span> <span>Petherson<span className="name-period" aria-hidden="true">.</span></span></h1>
   <div className="intro-bottom"><div className="intro-contact"><p className="hero-stack-line">React Native · Java · Spring Boot · TypeScript</p>
    <div className="actions"><Link className="button primary" href="#projetos" prefetch={false}>{en?"View projects":"Ver projetos"} <span aria-hidden="true">↘</span></Link><ResumeDownload en={en} compact/></div>
    <div id="contato" className="hero-contact"><a href={"mailto:"+CONTACT_EMAIL} data-evento="email_click">{CONTACT_EMAIL}</a><CopyEmail en={en}/></div><div className="route-profile-links"><a href="https://github.com/pethersonzada" data-evento="github_click">GitHub ↗</a><a href="https://www.linkedin.com/in/pethersonzada/" data-evento="linkedin_click">LinkedIn ↗</a></div>
   </div><a className="intro-preview" href={assetPath(prefix+"/projetos/")} aria-label={en?"Explore all projects":"Explorar todos os projetos"}>
    <div className="intro-preview-grid" aria-hidden="true"/><div className="intro-web"><ProductScreen project={dp} name="devproof-resume" eager sizes="(max-width: 600px) 62vw, (max-width: 900px) 35vw, 550px"/></div><div className="intro-phone"><ProductScreen project={bv} name="bevans-navegacao-clara" eager priority={false} sizes="(max-width: 760px) 22vw, 150px"/></div><span className="intro-preview-label">{en?"Explore my work":"Explore meus projetos"} ↗</span>
   </a></div>
  </section>
  <section id="projetos" className="showcase-section home-work" aria-labelledby="projects-title"><div className="showcase-heading"><h2 id="projects-title">{en?"Selected work":"Projetos selecionados"}</h2><Link prefetch={false} href={prefix+"/projetos"}>{en?"All projects":"Todos os projetos"} ↗</Link></div><div className="showcase-grid">{featured.map(slug=>projects.find(p=>p.slug===slug)).filter(Boolean).map(p=><CatalogProjectCard key={p.slug} project={p} en={en}/>)}</div></section>
  <section id="sobre" className="experience-about"><h2>{en?"About me and timeline":"Sobre mim e trajetória"}</h2><div><p>{en?"I study Systems Analysis and Development and am a qualified Computer Networks technician, with a focus on full-stack development.":"Sou estudante de Análise e Desenvolvimento de Sistemas e técnico em Redes de Computadores, com foco em desenvolvimento full stack."}</p><p>{en?"I develop web and mobile applications, working with interfaces, APIs and databases. I also have experience in IT support.":"Desenvolvo aplicações web e mobile, trabalhando com interfaces, APIs e bancos de dados. Também tenho experiência com suporte em TI."}</p><Trajectory en={en}/></div></section>
 </div>;
}
