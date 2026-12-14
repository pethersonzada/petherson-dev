
import Link from "next/link";
import ResumeDownload from "./ResumeDownload";
import Trajectory from "./Trajectory";
import CopyEmail from "./CopyEmail";
import {CONTACT_EMAIL} from "../data/contact.mjs";
import {origin} from "../data/site";
import {productOrder} from "../data/productExperience";
import WorkEdition from "./WorkEdition";
import FoldMark from "./FoldMark";
export default function PortfolioHome({projects,en=false}){
 const prefix=en?"/en":"",ordered=productOrder.map(slug=>projects.find(p=>p.slug===slug)).filter(Boolean);
 const schema={"@context":"https://schema.org","@type":"Person","@id":origin+"/#person",name:"Miguel Petherson Silva",jobTitle:en?"Junior full-stack developer":"Desenvolvedor Full Stack Júnior",url:origin,sameAs:["https://github.com/pethersonzada","https://www.linkedin.com/in/pethersonzada"]};
 return <div className="experience-home fold-home">
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
 <section className="fold-opening" aria-label={en?"Professional profile":"Apresentação profissional"}>
 <div className="fold-opening-field" aria-hidden="true"><i/><i/></div><div className="fold-introduction">
 <p className="fold-location">{en?"Pernambuco, Brazil":"Pernambuco, Brasil"}</p>
 <h1><span>Miguel</span><span>Petherson<span className="fold-period">.</span></span></h1>
 <p className="fold-role">{en?"Junior full-stack developer":"Desenvolvedor Full Stack Júnior"}</p>
 <p className="fold-stack">React Native · Java · Spring Boot · TypeScript</p>
 <div className="actions"><a className="button primary" href="#projetos">{en?"Explore the work":"Explorar projetos"} <span aria-hidden="true">↓</span></a><ResumeDownload en={en} compact/></div>
 <div className="fold-social"><a href="https://github.com/pethersonzada" data-evento="github_click">GitHub ↗</a><a href="https://www.linkedin.com/in/pethersonzada/" data-evento="linkedin_click">LinkedIn ↗</a></div>
 </div><FoldMark en={en}/>
 </section>
 <div className="fold-handoff" aria-hidden="true"><i/><i/><i/></div><section className="fold-works" id="projetos" aria-labelledby="projects-title"><div className="fold-section-title"><h2 id="projects-title">{en?"Work in practice":"Trabalho em prática"}</h2><Link prefetch={false} href={prefix+"/projetos"}>{en?"Project index":"Índice de projetos"} ↗</Link></div><WorkEdition projects={ordered} en={en}/></section>
 <section id="sobre" className="fold-about"><h2>{en?"About me":"Sobre mim"}</h2><div><p>{en?"I study Systems Analysis and Development and am a qualified Computer Networks technician, with a focus on full-stack development.":"Sou estudante de Análise e Desenvolvimento de Sistemas e técnico em Redes de Computadores, com foco em desenvolvimento full stack."}</p><p>{en?"I develop web and mobile applications, working with interfaces, APIs and databases. I also have experience in IT support.":"Desenvolvo aplicações web e mobile, trabalhando com interfaces, APIs e bancos de dados. Também tenho experiência com suporte em TI."}</p><Trajectory en={en}/></div></section>
 <section id="contato" className="fold-contact"><h2>{en?"Get in touch":"Vamos conversar"}</h2><div className="hero-contact"><a href={"mailto:"+CONTACT_EMAIL} data-evento="email_click">{CONTACT_EMAIL}</a><CopyEmail en={en}/></div><ResumeDownload en={en} compact/></section>
 </div>;
}
