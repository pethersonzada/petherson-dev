import Link from "next/link";
import ResumeDownload from "./ResumeDownload";
import Trajectory from "./Trajectory";
import CopyEmail from "./CopyEmail";
import {CONTACT_EMAIL} from "../data/contact.mjs";
import {origin} from "../data/site";
import {featuredProductOrder} from "../data/productExperience";
import ProjectSpread from "./ProjectSpread";
export default function PortfolioHome({projects,en=false}){
 const prefix=en?"/en":"",ordered=featuredProductOrder.map(slug=>projects.find(p=>p.slug===slug)).filter(Boolean);
 const schema={"@context":"https://schema.org","@type":"Person","@id":origin+"/#person",name:"Miguel Petherson Silva",jobTitle:en?"Junior full-stack developer":"Desenvolvedor Full Stack Júnior",url:origin,sameAs:["https://github.com/pethersonzada","https://www.linkedin.com/in/pethersonzada"]};
 return <div className="experience-home studio-home">
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
 <section className="studio-opening" aria-label={en?"Professional profile":"Apresentação profissional"}>
 <div className="studio-hero-content">
 <div className="studio-nameplate"><p className="studio-location">{en?"Pernambuco, Brazil":"Pernambuco, Brasil"}</p><h1><span className="studio-name-word"><span>Miguel</span></span>{" "}<span className="studio-name-word"><span>Petherson<span className="studio-dot">.</span></span></span></h1><p className="studio-role">{en?"Junior full-stack developer":"Desenvolvedor Full Stack Júnior"}</p></div>
 <div className="studio-hero-details"><p>React Native · Java · Spring Boot · TypeScript</p></div>
 <div className="studio-opening-actions"><a href="#projetos" className="button primary studio-explore">{en?"Explore projects":"Explorar projetos"} <span aria-hidden="true">↓</span></a><ResumeDownload en={en} compact/></div>
 <div className="studio-hero-social"><a href="https://github.com/pethersonzada" data-evento="github_click">GitHub ↗</a><a href="https://www.linkedin.com/in/pethersonzada/" data-evento="linkedin_click">LinkedIn ↗</a></div>
 </div>
 </section>
 <section className="studio-work" id="projetos" aria-labelledby="projects-title"><header className="studio-work-heading"><h2 id="projects-title">{en?"Selected projects":"Projetos em destaque"}</h2><Link prefetch={false} href={prefix+"/projetos"}>{en?"All projects":"Todos os projetos"} ↗</Link></header><ProjectSpread projects={ordered} en={en}/></section>
 <section id="sobre" className="studio-profile"><h2>{en?"About me":"Sobre mim"}</h2><div><p>{en?"I am a Computer Networks technician and a Systems Analysis and Development student at UNINASSAU Caruaru. I work as an apprentice in goods receiving at Novo Atacarejo and have also provided temporary on-site IT support.":"Sou técnico em Redes de Computadores e curso Análise e Desenvolvimento de Sistemas na UNINASSAU Caruaru. Trabalho como jovem aprendiz no recebimento de mercadorias do Novo Atacarejo e também tive uma experiência temporária com suporte presencial em TI."}</p><p>{en?"In my projects, I build web and mobile applications, from interfaces to APIs and databases. I am looking for an internship or a junior full-stack development role.":"Nos meus projetos, desenvolvo aplicações web e mobile, da interface à API e ao banco de dados. Busco uma oportunidade de estágio ou uma vaga de desenvolvimento full stack júnior."}</p><p>{en?"I also work with Linux cloud infrastructure, PostgreSQL backups, CI/CD and private MCP integrations with scoped authorization.":"Também trabalho com infraestrutura Linux em cloud, backups PostgreSQL, CI/CD e integrações privadas MCP com autorização por escopo."}</p><p><Link prefetch={false} href={prefix+"/estudos-tecnicos"}>{en?"Read technical case studies":"Ler estudos de caso técnicos"} ↗</Link></p><Trajectory en={en}/></div></section>
 <section id="contato" className="studio-contact"><h2>{en?"Get in touch":"Vamos conversar"}</h2><div className="hero-contact"><a href={"mailto:"+CONTACT_EMAIL} data-evento="email_click">{CONTACT_EMAIL}</a><CopyEmail en={en}/></div><div className="studio-contact-links"><a href="https://github.com/pethersonzada" data-evento="github_click">GitHub ↗</a><a href="https://www.linkedin.com/in/pethersonzada/" data-evento="linkedin_click">LinkedIn ↗</a><ResumeDownload en={en} compact/></div></section>
 </div>;
}
