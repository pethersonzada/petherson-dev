import Link from "next/link";
import {ArchitectureMap,DemoBevans,ProjectGallery,EngineeringLab} from "./CaseInteractions";
import TechnicalDetails from "./TechnicalDetails";
import ProjectShare from "./ProjectShare";
import PrintCase from "./PrintCase";
import DecisionRecords from "./DecisionRecords";
import CaseDossier from "./CaseDossier";
import PlaygroundLauncher from "./PlaygroundLauncher";
import {technical} from "../data/technical";
import AdvancedDetails from "./AdvancedDetails";
import {origin} from "../data/site";
const eventFor=url=>new URL(url).hostname==="github.com"?"github_click":"demo_click";
export default function CasePage({project:p,projects,en=false}){
 const mobile=p.slug==="bevans",prefix=en?"/en":"",url=origin+prefix+"/projetos/"+p.slug;
 const source=technical[p.slug];
 const schema={"@context":"https://schema.org","@type":"SoftwareSourceCode",name:p.name,description:p.summary,url,codeRepository:source?.repo??p.repository,programmingLanguage:source?.languages??p.languages,contributor:{"@type":"Person","@id":origin+"/#person",name:"Miguel Petherson Silva"},inLanguage:en?"en":"pt-BR"};
 const anchors=[["problema","Problema","Problem"],["contribuicao","Minha parte","Contribution"],["evidencias","Evidências","Evidence"],["detalhes","Detalhes avançados","Advanced details"],["arquitetura","Arquitetura","Architecture"],...(mobile?[["demonstracao","Demonstração","Demonstration"]]:[]),...(p.slug==="face-recognition"?[]:[["laboratorio","Fluxo interativo","Interactive flow"]]),["infraestrutura","Infraestrutura","Infrastructure"],["api","API","API"],...(!["marketplace-de-servicos","face-recognition"].includes(p.slug)?[["playground","Playground","Playground"]]:[]),["adrs","ADRs","ADRs"],["decisoes","Decisões técnicas","Technical decisions"],["telas","Telas","Screenshots"],["codigo","Código","Source"]];
 return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}}/><Link href={prefix+"/projetos"}>{en?"← All projects":"← Todos os projetos"}</Link><article className="case">
 <header><p className="kicker">{p.type}</p><h1>{p.name}</h1><p className="lead">{p.summary}</p><p className="stack">{p.stack.join(" · ")}</p><div className="actions">{p.links.slice(0,2).map(([label,url])=><a className="button" key={url} href={url} data-evento={eventFor(url)}>{label} ↗</a>)}</div><ProjectShare url={url} en={en}/><PrintCase en={en}/></header>
 <nav className="case-navigation" aria-label={en?"On this page":"Nesta página"}>{anchors.filter(([id])=>id==="telas"?p.images.length>0:source||["problema","contribuicao","evidencias","decisoes","codigo"].includes(id)).map(([id,pt,eng])=><a key={id} href={"#"+id}>{en?eng:pt}</a>)}</nav>
 <div className="casebody" id="decisoes">{p.sections.map(([title,body],i)=><section key={title} id={["problema","contribuicao","evidencias","decisao-1","decisao-2"][i]}><h2>{title}</h2><p>{body}</p>{i===2&&<div className="actions">{p.links.filter(([label])=>/CI|homologa|test record|teste|outage/i.test(label)).map(([label,url])=><a key={url} className="textlink" href={url} data-evento={eventFor(url)}>{label} ↗</a>)}</div>}</section>)}</div>
 {p.images.length>0&&<section id="telas"><h2>{p.slug==="face-recognition"?(en?"Project visuals":"Telas e identidade visual"):(en?"Project screenshots":"Telas do projeto")}</h2><ProjectGallery images={p.images} mobile={mobile} en={en}/></section>}
 {source&&<><AdvancedDetails en={en}><ArchitectureMap slug={p.slug} en={en}/>{mobile&&<DemoBevans en={en}/>}<EngineeringLab slug={p.slug} en={en}/><TechnicalDetails slug={p.slug} en={en}/><PlaygroundLauncher slug={p.slug} en={en}/><DecisionRecords slug={p.slug} en={en}/></AdvancedDetails><CaseDossier project={p} en={en} url={url}/></>}
 <section id="codigo"><h2>{en?"Source and demonstration":"Código e demonstração"}</h2><div className="actions">{p.links.map(([label,url])=><a className="textlink" key={url} href={url} data-evento={eventFor(url)}>{label} ↗</a>)}</div></section></article><nav className="actions" aria-label={en?"Other case studies":"Outros estudos de caso"}>{projects.filter(c=>c.slug!==p.slug).map(c=><Link key={c.slug} href={prefix+"/projetos/"+c.slug}>{c.name} →</Link>)}</nav></>;
}
