import {existsSync} from "node:fs";
import {join} from "node:path";
import Link from "next/link";
import Image from "./StaticImage";
import ResumeDownload from "./ResumeDownload";
import {ProjectCard} from "./Projects";
import Trajectory from "./Trajectory";
import {origin} from "../data/site";
export default function PortfolioHome({projects,en=false}){
 const prefix=en?"/en":"",caseURL=prefix+"/projetos/bevans";
 const photo=existsSync(join(process.cwd(),"public","profile.jpg"));
 const schema={"@context":"https://schema.org","@type":"Person","@id":origin+"/#person",name:"Miguel Petherson Silva",jobTitle:en?"Junior full-stack developer":"Desenvolvedor Full Stack Júnior",url:origin,sameAs:["https://github.com/pethersonzada","https://www.linkedin.com/in/pethersonzada"]};
 return <>
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
 <section className="hero career-hero"><div>
 <p className="kicker hero-eyebrow">Miguel Petherson Silva</p>
 <h1>{en?"Junior full-stack developer: Java and Spring Boot APIs, React Native and Next.js interfaces.":"Dev Full Stack Júnior: Java e Spring Boot na API, React Native e Next.js na tela."}</h1>
 <p className="lead">{en?"In BeVans, I connect passenger attendance in the Android app to the driver's route. Systems Analysis and Development student in Caruaru, seeking an internship or junior role.":"No BeVans, levo a presença do passageiro do app Android até a rota do motorista. Estudante de ADS em Caruaru, buscando estágio ou vaga júnior."}</p>
 <div className="actions"><Link prefetch={false} className="button primary" href={caseURL}>{en?"View BeVans":"Ver BeVans"}</Link><ResumeDownload en={en} compact/></div>
 <Link prefetch={false} className="textlink resume-secondary" href={prefix+"/curriculo"}>{en?"View Resume online":"Ver currículo online"} →</Link>
 </div><aside className="profile-card career-profile" aria-label={en?"Miguel Petherson profile":"Perfil de Miguel Petherson"}>
 <div className="profile-photo">{photo?<Image src="/profile.jpg" alt={en?"Miguel Petherson":"Miguel Petherson"} width={240} height={240} sizes="(max-width:760px) 96px, 176px"/>:<span aria-hidden="true">MP</span>}</div>
 <div><h2>Miguel Petherson</h2><p>{en?"Pernambuco, Brazil · Open to internships and junior roles":"Pernambuco · Estágio ou vaga júnior"}</p></div>
 <div className="profile-links"><a data-evento="github_click" href="https://github.com/pethersonzada">GitHub ↗</a><a data-evento="linkedin_click" href="https://www.linkedin.com/in/pethersonzada/">LinkedIn ↗</a></div>
 </aside></section>
 <section className="flagship career-flagship" id="bevans" aria-labelledby="flagship-title"><div className="flagship-copy"><p className="kicker">{en?"Featured project":"Projeto principal"}</p><h2 id="flagship-title">BeVans</h2><p className="lead">{en?"Passenger attendance connected to the driver's trip.":"Da presença do passageiro à viagem do motorista."}</p><p>{en?"I conceived and built the technical foundation end to end: Android, Spring Boot API, PostgreSQL, Firebase and Next.js web dashboard.":"Idealizei, arquitetei e desenvolvi a base técnica de ponta a ponta: Android, API Spring Boot, PostgreSQL, Firebase e painel Next.js."}</p><p>{en?"Backend CI: 412 main-suite and 151 PostgreSQL integration test executions passed. Public registration is closed; field GPS testing remains pending.":"CI do backend: 412 execuções na suíte principal e 151 na integração PostgreSQL aprovadas. Cadastro público fechado; GPS em campo pendente."}</p><div className="actions"><Link prefetch={false} className="button primary" href={caseURL}>{en?"Explore project":"Explorar o projeto"} →</Link><a className="textlink" data-evento="demo_click" href="https://bevans-webapp.vercel.app/">{en?"Visit platform":"Visitar plataforma"} ↗</a></div></div>
 <Link prefetch={false} className="feature" href={caseURL}><div className="devices"><Image src="/cases/revisao.webp" width={355} height={770} sizes="(max-width:760px) 34vw,180px" alt=""/><Image src="/cases/rotas.webp" width={355} height={770} sizes="(max-width:760px) 34vw,180px" alt=""/></div><div className="featureCaption"><strong>BeVans</strong><span>{en?"Explore case":"Explorar case"} ↗</span></div></Link></section>
 <section id="projetos"><div className="heading"><h2>{en?"Other projects":"Outros projetos"}</h2><Link prefetch={false} href={prefix+"/projetos"}>{en?"Full catalog":"Catálogo completo"} →</Link></div><div className="grid">{projects.filter(p=>p.slug!=="bevans").map(p=><ProjectCard key={p.slug} project={p} en={en}/>)}</div></section>
 <section id="sobre"><h2>{en?"About me":"Sobre mim"}</h2><p className="lead">{en?"I study Systems Analysis and Development at UNINASSAU Caruaru. I want to contribute to a development team through an internship or junior full-stack role.":"Curso Análise e Desenvolvimento de Sistemas na UNINASSAU Caruaru. Busco estágio ou vaga júnior full stack para contribuir com uma equipe de desenvolvimento."}</p><div className="skill-grid">{(en?[["Backend","Java · Spring Boot · Python · FastAPI"],["Frontend and mobile","React · Next.js · React Native · Expo"],["Data and infrastructure","PostgreSQL · Prisma · Firebase · Docker"]]:[["Backend","Java · Spring Boot · Python · FastAPI"],["Frontend e mobile","React · Next.js · React Native · Expo"],["Dados e infraestrutura","PostgreSQL · Prisma · Firebase · Docker"]]).map(([title,body])=><article key={title}><h3>{title}</h3><p>{body}</p></article>)}</div><Trajectory en={en}/></section>
 </>;
}
