import {existsSync} from "node:fs";
import {join} from "node:path";
import Link from "next/link";
import Image from "./StaticImage";
import ResumeDownload from "./ResumeDownload";
import {ProjectCard} from "./Projects";
import Trajectory from "./Trajectory";
import {caseImage} from "../data/caseImages";
import {origin} from "../data/site";
export default function PortfolioHome({projects,en=false}){
 const prefix=en?"/en":"",caseURL=prefix+"/projetos/bevans";
 const photo=existsSync(join(process.cwd(),"public","profile.jpg"));
 const schema={"@context":"https://schema.org","@type":"Person","@id":origin+"/#person",name:"Miguel Petherson Silva",jobTitle:en?"Junior full-stack developer":"Desenvolvedor Full Stack Júnior",url:origin,sameAs:["https://github.com/pethersonzada","https://www.linkedin.com/in/pethersonzada"]};
 return <>
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
 <section className="hero career-hero"><div>
 <p className="kicker hero-eyebrow">Miguel Petherson Silva</p>
 <h1>{en?"Junior full-stack dev: from Android app to Java API":"Dev full stack júnior: do app Android à API Java"}</h1>
 <p className="lead">{en?"I study software development in Caruaru and build web and mobile applications with Java, Spring Boot, React Native and Next.js. I am looking for an internship or junior role.":"Curso ADS em Caruaru e desenvolvo aplicações web e mobile com Java, Spring Boot, React Native e Next.js. Busco estágio ou vaga júnior."}</p>
 <div className="actions"><Link prefetch={false} className="button primary" href={caseURL}>{en?"View BeVans":"Ver BeVans"}</Link><ResumeDownload en={en} compact/></div>
 <Link prefetch={false} className="textlink resume-secondary" href={prefix+"/curriculo"}>{en?"View Resume online":"Ver currículo online"} →</Link>
 </div><aside className="profile-card career-profile" aria-label={en?"Miguel Petherson profile":"Perfil de Miguel Petherson"}>
 <div className="profile-photo">{photo?<Image src="/profile.jpg" alt={en?"Miguel Petherson":"Miguel Petherson"} width={240} height={240} sizes="(max-width:760px) 96px, 176px"/>:<span aria-hidden="true">MP</span>}</div>
 <div><h2>Miguel Petherson</h2><p>{en?"Pernambuco, Brazil · Open to internships and junior roles":"Pernambuco · Estágio ou vaga júnior"}</p></div>
 <div className="profile-links"><a data-evento="github_click" href="https://github.com/pethersonzada">GitHub ↗</a><a data-evento="linkedin_click" href="https://www.linkedin.com/in/pethersonzada/">LinkedIn ↗</a></div>
 </aside></section>
 <section className="flagship career-flagship" id="bevans" aria-labelledby="flagship-title"><div className="flagship-copy"><p className="kicker">{en?"Featured project":"Projeto principal"}</p><h2 id="flagship-title">BeVans</h2><p className="lead">{en?"An app for university van transportation.":"Aplicativo para transporte universitário."}</p><p>{en?"I created BeVans and built its Android app, Spring Boot API and web dashboard. Students confirm their trips, and drivers manage attendance and routes.":"Criei o BeVans e desenvolvi o app Android, a API em Spring Boot e o painel web. Os estudantes confirmam a ida e a volta, e o motorista organiza os embarques e as rotas."}</p><p>{en?"Backend tests passed for the simulated API and an isolated PostgreSQL database. Registration is closed; GPS field testing is pending.":"Os testes do backend passaram com API simulada e PostgreSQL isolado. O cadastro está fechado e falta testar o GPS em campo."}</p><div className="actions"><Link prefetch={false} className="button primary" href={caseURL}>{en?"Explore project":"Explorar o projeto"} →</Link><a className="textlink" data-evento="demo_click" href="https://bevans-webapp.vercel.app/">{en?"Visit platform":"Visitar plataforma"} ↗</a></div></div>
 <Link prefetch={false} className="feature" href={caseURL}><div className="devices"><Image {...caseImage("bevans-motorista",true)} sizes="(max-width:760px) 34vw,180px" alt=""/><Image {...caseImage("bevans-notificacoes",true)} sizes="(max-width:760px) 34vw,180px" alt=""/></div><div className="featureCaption"><strong>BeVans</strong><span>{en?"Explore case":"Explorar case"} ↗</span></div></Link></section>
 <section id="projetos"><div className="heading"><h2>{en?"Selected projects":"Projetos selecionados"}</h2><Link prefetch={false} href={prefix+"/projetos"}>{en?"Full catalog":"Catálogo completo"} →</Link></div><div className="grid">{projects.filter(p=>["devproof","marketplace-de-servicos"].includes(p.slug)).map(p=><ProjectCard key={p.slug} project={p} en={en}/>)}</div></section>
 <section id="sobre"><h2>{en?"About me":"Sobre mim"}</h2><p className="lead">{en?"I study Systems Analysis and Development at UNINASSAU Caruaru. I also work as an apprentice at Novo Atacarejo.":"Curso Análise e Desenvolvimento de Sistemas na UNINASSAU Caruaru e trabalho como jovem aprendiz no Novo Atacarejo."}</p><div className="skill-grid">{(en?[["Backend","Java · Spring Boot · Python · FastAPI"],["Frontend and mobile","React · Next.js · React Native · Expo"],["Data and infrastructure","PostgreSQL · Prisma · Firebase · Docker"]]:[["Backend","Java · Spring Boot · Python · FastAPI"],["Frontend e mobile","React · Next.js · React Native · Expo"],["Dados e infraestrutura","PostgreSQL · Prisma · Firebase · Docker"]]).map(([title,body])=><article key={title}><h3>{title}</h3><p>{body}</p></article>)}</div><Trajectory en={en}/></section>
 </>;
}
