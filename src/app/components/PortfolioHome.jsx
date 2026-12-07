import { Inter } from "next/font/google";
import {existsSync} from "node:fs";
import {join} from "node:path";
import Link from "next/link";
import Image from "./StaticImage";
import PortraitImage from "next/image";
import CopyEmail from "./CopyEmail";
import { CONTACT_EMAIL } from "../data/contact.mjs";
import { assetPath } from "../data/assetPath";
import ResumeDownload from "./ResumeDownload";
import {ProjectCard} from "./Projects";
import Trajectory from "./Trajectory";
import {caseImage} from "../data/caseImages";
import {origin} from "../data/site";
import {RoadEngraving} from "./RoadArtwork";
import RoadProgress from "./RoadProgress";
const homeInter = Inter({ subsets: ["latin"], weight: ["400","700"], display: "optional" });
export default function PortfolioHome({projects,en=false}){
 const prefix=en?"/en":"",caseURL=prefix+"/projetos/bevans";
 const photo=existsSync(join(process.cwd(),"public","profile.jpg"));
 const schema={"@context":"https://schema.org","@type":"Person","@id":origin+"/#person",name:"Miguel Petherson Silva",jobTitle:en?"Junior full-stack developer":"Desenvolvedor Full Stack Júnior",url:origin,sameAs:["https://github.com/pethersonzada","https://www.linkedin.com/in/pethersonzada"]};
 return <>
 <style>{`html:has(.rota-home){--font-body:${homeInter.style.fontFamily}}`}</style>
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
 <section className="hero career-hero rota-home"><div className="route-hero-copy">
 <p className="kicker hero-eyebrow">Miguel Petherson Silva <span className="hero-location">· {en?"Caruaru, Pernambuco, Brazil":"Caruaru, Pernambuco"}</span></p>
 <h1><span>{en?"Junior full-stack dev:":"Dev full stack júnior:"}</span>{" "}<span>{en?<>from Android app to <span className="hero-nowrap">Java API</span></>:<>do app Android à <span className="hero-nowrap">API Java</span></>}</span></h1>
 <p className="lead">{en?"Seeking an internship or junior role. I build mobile and web applications with authenticated APIs and automated tests.":"Busco estágio ou vaga júnior. Desenvolvo aplicações web e mobile com APIs autenticadas e testes automatizados."}</p>
 <div className="actions"><Link prefetch={false} className="button primary" href={caseURL}>{en?"View BeVans":"Ver BeVans"}</Link><ResumeDownload en={en} compact/></div>
 <p className="hero-proof-line">{projects.length} {en?"case studies · E2E in 3 browsers":"projetos · E2E em 3 navegadores"}</p>
 <div className="route-profile-links profile-card"><span className="sr-only">Miguel Petherson</span><a data-evento="github_click" href="https://github.com/pethersonzada">GitHub ↗</a><a data-evento="linkedin_click" href="https://www.linkedin.com/in/pethersonzada/">LinkedIn ↗</a><Link prefetch={false} className="textlink resume-secondary" href={prefix+"/curriculo"}>{en?"View Resume":"Ver currículo"}</Link></div>
 <div className="hero-contact"><a data-evento="email_click" href={"mailto:"+CONTACT_EMAIL}>{CONTACT_EMAIL}</a><CopyEmail en={en} compact/></div>
 </div><aside className="career-profile route-engraving-panel" aria-label={en?"Miguel Petherson profile":"Perfil de Miguel Petherson"}>
 <figure className="road-engraving" aria-hidden="true"><RoadEngraving/></figure>
 <div className="route-portrait">{photo?<PortraitImage src={assetPath("/profile.jpg")} alt="Miguel Petherson" width={240} height={240} sizes="(max-width:760px) 48px, 76px" loading="lazy"/>:<span className="portrait-monogram" aria-hidden="true">MP</span>}</div>
 </aside><RoadProgress/></section>
 <div className="route-index"><h2>{en?"Featured projects":"Projetos em destaque"}</h2><Link prefetch={false} href={prefix+"/projetos"}>{en?"Full catalog":"Catálogo completo"}&nbsp;→</Link></div>
 <section className="flagship career-flagship route-bevans identity-bevans" id="bevans" aria-labelledby="flagship-title" data-route-stop="01"><div className="flagship-copy"><p className="kicker">{en?"01 / Main project":"01 / Projeto principal"}</p><h2 id="flagship-title">BeVans</h2><p className="lead">{en?"University transportation by van":"Transporte universitário por vans"}</p><p>{en?"I created BeVans and built its Android app, Spring Boot API and web dashboard. Students confirm their trips, and drivers manage attendance and routes.":"Criei o BeVans e desenvolvi o app Android, a API em Spring Boot e o painel web. Os estudantes confirmam a ida e a volta, e o motorista organiza os embarques e as rotas."}</p><p className="flagship-evidence">{en?"How it was verified: API and PostgreSQL tests passed.":"Como foi verificado: testes de API e PostgreSQL aprovados."}</p><p className="project-current-state">{en?"Current stage: pilot in a validation environment. Next step: field GPS testing.":"Estágio atual: piloto em ambiente de validação. Próximo passo: testes de GPS em campo."}</p><ul className="route-tech" aria-label={en?"Technologies":"Tecnologias"}>{["React Native","Spring Boot","PostgreSQL","Next.js"].map(t=><li key={t}>{t}</li>)}</ul><div className="actions"><Link prefetch={false} className="button primary" href={caseURL}>{en?"Explore project":"Explorar o projeto"} →</Link><a className="textlink" data-evento="demo_click" href="https://bevans-webapp.vercel.app/">{en?"Visit platform":"Visitar plataforma"} ↗</a></div></div>
 <Link prefetch={false} className="feature bevans-showcase" href={caseURL}>
 <div className="bevans-showcase-header">{en?"Android app":"Aplicativo Android"}</div>
 <div className="devices bevans-stage">
  <figure className="bevans-device bevans-device-home"><Image {...caseImage("bevans-painel-atual",true)} sizes="(max-width:760px) calc(50vw - 70px), (max-width:1100px) 22vw, 240px" alt={en?"Driver dashboard in the Android app":"Painel do motorista no app Android"}/><figcaption className="bevans-device-label">{en?"Driver dashboard":"Painel do motorista"}</figcaption></figure>
  <figure className="bevans-device bevans-device-map"><Image {...caseImage("bevans-rota-clara",true)} sizes="(max-width:760px) calc(50vw - 70px), (max-width:1100px) 22vw, 240px" alt={en?"GPS navigation and route in the Android app":"Navegação GPS e percurso no app Android"}/><figcaption className="bevans-device-label">{en?"GPS navigation":"Navegação GPS"}</figcaption></figure>
 </div>
 <p className="bevans-showcase-note">{en?"Test screenshots · personal details replaced with sample data.":"Capturas do ambiente de teste · dados pessoais substituídos por exemplos."}</p></Link></section>
 <section id="projetos" className="route-projects"><h2 className="route-section-title">{en?"Other featured projects":"Mais projetos em destaque"}</h2><div className="grid">{projects.filter(p=>["devproof","marketplace-de-servicos"].includes(p.slug)).map(p=><ProjectCard key={p.slug} project={p} en={en} route/>)}</div><div className="route-catalog-end"><p>{en?"Explore all six case studies, including RM Control, Face Recognition and HelpDesk TI.":"Conheça os seis estudos de caso, incluindo RM Control, Face Recognition e HelpDesk TI."}</p><Link className="button" prefetch={false} href={prefix+"/projetos"}>{en?"Browse all six cases":"Ver os 6 estudos de caso"} →</Link></div></section>
 <section id="sobre" className="route-about"><p className="kicker">{en?"Education and experience":"Formação e experiência"}</p><h2>{en?"About me":"Sobre mim"}</h2><p className="lead">{en?"I study Systems Analysis and Development at UNINASSAU Caruaru and work as an apprentice in receiving at Novo Atacarejo, with IT coverage. Working with operational records and tickets reinforces attention to process, consistency and software reliability.":"Curso Análise e Desenvolvimento de Sistemas na UNINASSAU Caruaru e trabalho como Jovem Aprendiz no Recebimento de Mercadorias do Novo Atacarejo, com cobertura em TI. A rotina de documentos e chamados reforça minha atenção a processos, consistência e confiabilidade de sistemas."}</p><div className="skill-grid"><article><h3>{en?"Frequent use in projects":"Uso frequente em projetos"}</h3><p>React · Next.js · TypeScript · Python · FastAPI · PostgreSQL</p><small>{en?"Recurring across documented repositories.":"Recorrentes nos repositórios documentados."}</small></article><article><h3>{en?"Applied in projects":"Aplicado em projetos"}</h3><p>Java · Spring Boot · React Native · Expo · Prisma · Firebase · SQLite · Docker Compose</p></article><article><h3>{en?"Applied in projects: testing and delivery":"Aplicado em projetos: testes e entrega"}</h3><p>Playwright · GitHub Actions · JUnit · pytest · Vitest</p><small>{en?"Verified in dependencies and workflows.":"Verificados nas dependências e nos workflows."}</small></article></div><Trajectory en={en}/></section>
 </>;
}
