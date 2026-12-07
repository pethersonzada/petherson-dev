import Link from "next/link";
import ProjectGallery from "./ProjectGallery";
import LazyEngineering from "./LazyEngineering";
import ProjectShare from "./ProjectShare";
import PrintCase from "./PrintCase";
import DecisionRecords from "./DecisionRecords";
import CaseDossier from "./CaseDossier";
import {technical} from "../data/technical";
import AdvancedDetails from "./AdvancedDetails";
import {origin} from "../data/site";
import {caseStatus} from "../data/caseStatus";
import {RouteTicket} from "./RoadArtwork";
import ProjectMotif from "./ProjectMotif";
const eventFor=url=>new URL(url).hostname==="github.com"?"github_click":"demo_click";
export default function CasePage({project:p,projects,en=false}){
 const mobile=p.slug==="bevans",prefix=en?"/en":"",url=origin+prefix+"/projetos/"+p.slug;
 const source=technical[p.slug],state=caseStatus(p.slug,en);
 const schema={"@context":"https://schema.org","@type":"SoftwareSourceCode",name:p.name,description:p.summary,url,codeRepository:source?.repo??p.repository,programmingLanguage:source?.languages??p.languages,contributor:{"@type":"Person","@id":origin+"/#person",name:"Miguel Petherson Silva"},inLanguage:en?"en":"pt-BR"};
 const anchors=[["problema","Problema","Problem"],["contribuicao","Minha parte","Contribution"],["evidencias","Evidências","Evidence"],["telas","Telas","Screenshots"],["codigo","Código","Source"]];
 const headerContent=<><p className="kicker">{p.type} <span className="case-status">{state.label}</span></p><h1>{p.name}</h1><p className="lead">{p.summary}</p><p className="stack">{p.stack.join(" · ")}</p><div className="actions">{p.links.slice(0,2).map(([label,url])=><a className="button" key={url} href={url} data-evento={eventFor(url)}>{label} ↗</a>)}</div></>;
 return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}}/><Link prefetch={false} href={prefix+"/projetos"}>{en?"← All projects":"← Todos os projetos"}</Link><article className={"case case-identity identity-"+p.slug+" rota-study"+(mobile?" rota-case":"")}>
 <header><div className="route-case-copy">{mobile&&<p className="route-case-index">{en?"01 / Main project":"01 / Projeto principal"}</p>}{headerContent}</div>{mobile?<RouteTicket en={en}/>:<ProjectMotif slug={p.slug} name={p.name} en={en}/>}</header>
 <nav className="case-navigation" aria-label={en?"On this page":"Nesta página"}>{anchors.filter(([id])=>id!=="telas"||p.images.length>0).map(([id,pt,eng])=><a key={id} href={"#"+id}>{en?eng:pt}</a>)}</nav>
 <div className="casebody" id="decisoes">{p.sections.slice(0,3).map(([title,body],i)=><section key={title} id={["problema","contribuicao","evidencias"][i]}><h2>{(en?["Context and problem","Technical decisions and architecture","How it was verified"]:["Contexto e problema","Decisões técnicas e arquitetura","Como foi verificado"])[i]}</h2><p>{body}</p>{i===1&&<><p className="stack">{p.stack.join(" · ")}</p><p>{p.sections[3][1]}</p><a href="#detalhes" className="textlink">{en?"More technical decisions and trade-offs":"Mais decisões técnicas e trade-offs"} →</a></>}{i===2&&<div className="actions">{p.links.filter(([label])=>/CI|homologa|test record|teste|outage|end-to-end/i.test(label)).map(([label,url])=><a key={url} className="textlink" href={url} data-evento={eventFor(url)}>{label} ↗</a>)}</div>}</section>)}</div>
 <section id="estado-atual"><h2>{en?"Current state and next steps":"Estado atual e próximos passos"}</h2><p>{state.next}</p></section>
 {p.images.length>0&&<section id="telas"><h2>{p.slug==="face-recognition"?(en?"Project visuals":"Telas e identidade visual"):(en?"Project screenshots":"Telas do projeto")}</h2>{mobile&&<p className="muted">{en?"Screenshots from testing; personal details have been replaced with sample data.":"Capturas do ambiente de teste; dados pessoais foram substituídos por exemplos."}</p>}<ProjectGallery images={p.images} mobile={mobile} en={en}/></section>}
 <AdvancedDetails en={en}><div className="casebody">{p.sections.slice(3).map(([title,body],i)=><section key={title} id={"decisao-"+(i+1)}><h2>{title}</h2><p>{body}</p></section>)}</div>{source&&<><LazyEngineering slug={p.slug} en={en}><section id="arquitetura"><h2>{en?"Architecture":"Arquitetura"}</h2><p>{p.stack.join(" · ")}</p></section>{mobile&&<section id="demonstracao"><h2>{en?"Guided demonstration":"Demonstração guiada"}</h2></section>}<section id="laboratorio"><h2>{en?"Engineering scenarios":"Cenários de engenharia"}</h2></section><section id="infraestrutura"><h2>{en?"Infrastructure and deployment":"Infraestrutura e implantação"}</h2>{source.infra.map(n=><p key={n[0]}>{n[0]} · {n[1]}: {n[en?3:2]}</p>)}</section><section id="api"><h2>{en?"API reference":"Documentação da API"}</h2>{source.api.map(a=><p key={a.method+" "+a.path}>{a.method} {a.path} · {a.desc[en?1:0]}</p>)}</section>{!["marketplace-de-servicos","face-recognition"].includes(p.slug)&&<section id="playground"><h2>{en?"API playground":"Playground de API"}</h2></section>}</LazyEngineering><DecisionRecords slug={p.slug} en={en}/></>}</AdvancedDetails>{source&&<CaseDossier project={p} en={en} url={url}/>}
 <section id="codigo"><h2>{en?"Source and demonstration":"Código e demonstração"}</h2><div className="actions">{p.links.map(([label,url])=><a className="textlink" key={url} href={url} data-evento={eventFor(url)}>{label} ↗</a>)}</div></section><div className="actions case-actions"><ProjectShare url={url} en={en}/><PrintCase en={en}/></div></article><nav className="actions" aria-label={en?"Other case studies":"Outros estudos de caso"}>{projects.filter(c=>c.slug!==p.slug).map(c=><Link prefetch={false} key={c.slug} href={prefix+"/projetos/"+c.slug}>{c.name} →</Link>)}</nav></>;
}
