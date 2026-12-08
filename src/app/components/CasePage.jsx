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
import CaseDiagram from "./CaseDiagram";
import CaseNavigation from "./CaseNavigation";
import {editorialCase} from "../data/caseEditorial";
import CaseProductPreview from "./CaseProductPreview";
import StaticImage from "./StaticImage";
import {caseImage} from "../data/caseImages";
import "../project-editorial.css";
const eventFor=url=>new URL(url).hostname==="github.com"?"github_click":"demo_click";
export default function CasePage({project:p,projects,en=false}){
 const mobile=p.slug==="bevans",prefix=en?"/en":"",url=origin+prefix+"/projetos/"+p.slug;
 const source=technical[p.slug],state=caseStatus(p.slug,en),meta=editorialCase(p.slug,en);
 const schema={"@context":"https://schema.org","@type":"SoftwareSourceCode",name:p.name,description:p.summary,url,codeRepository:source?.repo??p.repository,programmingLanguage:source?.languages??p.languages,contributor:{"@type":"Person","@id":origin+"/#person",name:"Miguel Petherson Silva"},inLanguage:en?"en":"pt-BR"};
 const anchors=[["problema","Problema","Problem"],["contribuicao","Minha contribuição","My contribution"],["evidencias","Verificação","Verification"],["estado-atual","Estado atual","Current state"],["telas","Telas","Screenshots"],["codigo","Código","Source"]];
 const next=projects[(projects.findIndex(c=>c.slug===p.slug)+1)%projects.length];
 
 return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}}/><Link className="case-breadcrumb project-editorial-breadcrumb" prefetch={false} href={prefix+"/projetos"}>{en?"← All projects":"← Todos os projetos"}</Link><article className={"case case-identity identity-"+p.slug+" rota-study editorial-case project-editorial-case"+(mobile?" rota-case":"")}>
 <header><div className="route-case-copy"><p className="case-heading-meta">{p.type}</p><h1>{p.name}</h1><p className="lead">{p.summary}</p></div>{p.images.length>0&&<CaseProductPreview images={p.images} slug={p.slug} en={en}/>}</header>
 <dl className="case-metadata editorial-essential"><div><dt>{en?"Core stack":"Tecnologias essenciais"}</dt><dd>{p.stack.slice(0,4).join(" · ")}</dd></div></dl>
 <div className="case-reading-grid"><aside className="case-sidebar"><CaseNavigation en={en} anchors={anchors.filter(([id])=>id!=="telas"||p.images.length>0)}/></aside><div className="case-reading-content">
 <div className="casebody" id="decisoes">{p.sections.slice(0,3).map(([title,body],i)=><section key={title} id={["problema","contribuicao","evidencias"][i]}><h2>{(en?["The problem","My contribution","Results and evidence"]:["O problema","Minha contribuição","Resultados e evidências"])[i]}</h2>{i===1&&<p className="editorial-role">{meta.role}</p>}{i===2&&mobile&&body.startsWith("563 ")?<p className="editorial-result"><strong>563</strong> {body.slice(4)}</p>:<p>{body}</p>}{i===2&&<>{mobile&&<a href="#demonstracao" className="textlink">{en?"Explore guided demonstration":"Explorar demonstração guiada"} →</a>}<a className="textlink editorial-evidence-link" href="#codigo">{en?"Inspect source and test records":"Consultar código e registros de testes"} →</a></>}</section>)}</div>
 <section id="estado-atual" className="case-current-state"><h2>{en?"Current state and next steps":"Estado atual e próximos passos"}</h2><p><span className="case-status">{state.label}</span></p><p>{state.next}</p></section>
 {p.images.length>0&&<section id="telas"><h2>{p.slug==="face-recognition"?(en?"Project visuals":"Telas e identidade visual"):(en?"Project screenshots":"Telas do projeto")}</h2>{mobile&&<p className="muted">{en?"Screenshots from testing; personal details have been replaced with sample data.":"Capturas do ambiente de teste; dados pessoais foram substituídos por exemplos."}</p>}<ProjectGallery images={p.images} mobile={mobile} en={en}/></section>}
 <section id="codigo"><h2>{en?"Source and demonstration":"Código e demonstração"}</h2><div className="actions">{p.links.map(([label,url])=><a className="textlink" key={url} href={url} data-evento={eventFor(url)}>{label} ↗</a>)}</div></section><AdvancedDetails en={en}><CaseDiagram slug={p.slug} en={en}/><dl className="editorial-technical-meta"><div><dt>{en?"Architecture":"Arquitetura"}</dt><dd>{meta.architecture}</dd></div><div><dt>{en?"Verification / tests":"Verificação / testes"}</dt><dd>{meta.verification}</dd></div><div><dt>{en?"Full technology stack":"Tecnologias completas"}</dt><dd>{p.stack.join(" · ")}</dd></div></dl><div className="casebody">{p.sections.slice(3).map(([title,body],i)=><section key={title} id={"decisao-"+(i+1)}><h2>{title}</h2><p>{body}</p></section>)}</div>{source&&<><LazyEngineering slug={p.slug} en={en}><section id="arquitetura"><h2>{en?"Architecture":"Arquitetura"}</h2><p>{p.stack.join(" · ")}</p></section>{mobile&&<section id="demonstracao"><h2>{en?"Guided demonstration":"Demonstração guiada"}</h2></section>}<section id="laboratorio"><h2>{en?"Engineering scenarios":"Cenários de engenharia"}</h2></section><section id="infraestrutura"><h2>{en?"Infrastructure and deployment":"Infraestrutura e implantação"}</h2>{source.infra.map(n=><p key={n[0]}>{n[0]} · {n[1]}: {n[en?3:2]}</p>)}</section><section id="api"><h2>{en?"API reference":"Documentação da API"}</h2>{source.api.map(a=><p key={a.method+" "+a.path}>{a.method} {a.path} · {a.desc[en?1:0]}</p>)}</section>{!["marketplace-de-servicos","face-recognition"].includes(p.slug)&&<section id="playground"><h2>{en?"API playground":"Playground de API"}</h2></section>}</LazyEngineering><DecisionRecords slug={p.slug} en={en}/></>}</AdvancedDetails>{source&&<CaseDossier project={p} en={en} url={url}/>}<div className="actions case-actions"><ProjectShare url={url} en={en}/><PrintCase en={en}/></div><Link prefetch={false} className="button case-return" href={prefix+"/projetos"}>{en?"← Back to projects":"← Voltar para projetos"}</Link></div></div></article><nav className="editorial-next-project" aria-label={en?"Other case studies":"Outros estudos de caso"}><Link prefetch={false} className="next-project-feature" href={prefix+"/projetos/"+next.slug}><div><span>{en?"Next project":"Próximo projeto"}</span><strong>{next.name} →</strong><p>{next.summary}</p></div>{next.images.length>0&&<StaticImage {...caseImage(next.images[0][0],next.slug==="bevans")} alt="" sizes="(max-width:759px) 120px, 280px"/>}</Link><div className="editorial-other-links">{projects.filter(c=>c.slug!==p.slug&&c.slug!==next.slug).map(c=><Link prefetch={false} key={c.slug} href={prefix+"/projetos/"+c.slug}>{c.name} →</Link>)}</div></nav></>;
}
