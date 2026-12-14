import Link from "next/link";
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
import {editorialCase} from "../data/caseEditorial";
import CaseProductPreview from "./CaseProductPreview";
import CaseLinks,{FullTechnologyStack} from "./CaseLinks";
import ProductArtwork from "./ProductArtwork";
import ProductStory from "./ProductStory";
import ProductInteractive from "./ProductInteractive";
import {caseNarrative} from "../data/caseNarrative";
import {productExperience} from "../data/productExperience";
import {assetPath} from "../data/assetPath";
import "../project-editorial.css";
export default function CasePage({project:p,projects,en=false}){
 const mobile=p.slug==="bevans",prefix=en?"/en":"",url=origin+prefix+"/projetos/"+p.slug;
 const source=technical[p.slug],state=caseStatus(p.slug,en),meta=editorialCase(p.slug,en),info=productExperience(p.slug,en),narrative=caseNarrative(p.slug,en);
 const schema={"@context":"https://schema.org","@type":"SoftwareSourceCode",name:p.name,description:p.summary,url,codeRepository:source?.repo??p.repository,programmingLanguage:source?.languages??p.languages,contributor:{"@type":"Person","@id":origin+"/#person",name:"Miguel Petherson Silva"},inLanguage:en?"en":"pt-BR"};
 const next=projects[(projects.findIndex(c=>c.slug===p.slug)+1)%projects.length];
 const demo=p.slug==="helpdesk-ti"?"https://youtu.be/XTesqtbclFo":p.slug==="rm-control"?"https://rm-control-frontend.vercel.app/demo":p.links.find(([,u])=>!u.includes("github.com")&&!u.endsWith("/health"))?.[1];
 const repo=p.links.find(([,u])=>/^https:\/\/github\.com\/[^/]+\/[^/]+\/?$/.test(u))?.[1];
 const label=p.slug==="helpdesk-ti"?(en?"Watch demonstration":"Assistir demonstração"):p.slug==="bevans"?(en?"Visit web platform":"Visitar plataforma web"):p.slug==="face-recognition"?(en?"Visit web platform":"Visitar plataforma web"):(en?"Try the demo":"Experimentar demo");
 return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}}/><article className="case project-editorial-case experience-case" data-product={p.slug}>
 <header className="product-opening"><a className="experience-back case-breadcrumb" href={assetPath(prefix+"/projetos/")}>← {en?"All projects":"Todos os projetos"}</a>
 <div className="product-opening-title"><div><p className="experience-label">{info.kind}</p><h1>{p.name}</h1></div><div className="opening-aside"><p className="product-description">{narrative.problem}</p><p className="product-scope">{p.type} · {state.label}</p><p className="opening-role">{en?"My contribution":"Minha contribuição"}: {meta.role}</p><div className="actions product-actions">{demo&&<a className="button primary" href={demo} data-evento="demo_click">{label} ↗</a>}{repo&&<a className="button" href={repo} data-evento="github_click">{en?"Source code":"Código-fonte"} ↗</a>}<a className="textlink" href="#contribuicao">{en?"My contribution":"Minha contribuição"} ↓</a></div></div></div>
 <ProductArtwork project={p} en={en} shared hero eager/>
 </header>
 <nav className="product-jump-nav" aria-label={en?"Explore this project":"Explorar este projeto"}><a href="#contribuicao">{en?"Contribution":"Contribuição"}</a><a href="#problema">{en?"Product":"Produto"}</a><a href="#telas">{en?"Screens":"Telas"}</a><a href="#detalhes">{en?"Technical details":"Detalhes técnicos"}</a></nav>
 <section id="contribuicao" className="contribution-band"><div><p className="experience-label">{en?"My contribution":"Minha contribuição"}</p><h2>{meta.role}</h2></div><p>{narrative.contribution}</p></section>
 <ProductStory project={p} en={en}/>
 {(mobile||p.slug==="helpdesk-ti")&&<ProductInteractive slug={p.slug} en={en}/>}
 <section className="case-gallery-section"><div className="showcase-heading"><h2>{en?"Explore the screens":"Explore as telas"}</h2><p>{en?"Actual product screenshots":"Capturas reais do produto"}</p></div><CaseProductPreview images={p.images} slug={p.slug} en={en}/></section>
 <section id="estado-atual" className="scope-band"><div><p className="experience-label">{en?"Current state":"Estado atual"}</p><h2>{state.label}</h2></div><p>{state.next}</p></section>
 <AdvancedDetails en={en}><div className="case-reading-content">
 <div className="casebody"><section><h2>{p.sections[0][0]}</h2><p>{p.sections[0][1]}</p></section><section><h2>{en?"Implementation scope":"Escopo da implementação"}</h2><p>{p.sections[1][1]}</p></section><section id="evidencias"><h2>{p.sections[2][0]}</h2><p>{p.sections[2][1]}</p></section></div>
 <CaseLinks project={p} en={en}/>
 <CaseDiagram slug={p.slug} en={en}/><dl className="editorial-technical-meta"><div><dt>{en?"Architecture":"Arquitetura"}</dt><dd>{meta.architecture}</dd></div><div><dt>{en?"Verification / tests":"Verificação / testes"}</dt><dd>{meta.verification}</dd></div><div><dt>{en?"Full technology stack":"Tecnologias completas"}</dt><dd><FullTechnologyStack slug={p.slug} en={en}/></dd></div></dl><div className="casebody">{p.sections.slice(3).map(([title,body],i)=><section key={title} id={"decisao-"+(i+1)}><h2>{title}</h2><p>{body}</p></section>)}</div>{source?<><LazyEngineering slug={p.slug} en={en} productLab={mobile||p.slug==="helpdesk-ti"}><section id="arquitetura"><h2>{en?"Architecture":"Arquitetura"}</h2><p>{p.stack.join(" · ")}</p></section>{!mobile&&p.slug!=="helpdesk-ti"&&<section id="laboratorio"><h2>{en?"Engineering scenarios":"Cenários de engenharia"}</h2></section>}<section id="infraestrutura"><h2>{en?"Infrastructure and deployment":"Infraestrutura e implantação"}</h2>{source.infra.map(n=><p key={n[0]}>{n[0]} · {n[1]}: {n[en?3:2]}</p>)}</section><section id="api"><h2>{en?"API reference":"Documentação da API"}</h2>{source.api.map(a=><p key={a.method+" "+a.path}>{a.method} {a.path} · {a.desc[en?1:0]}</p>)}</section>{!["marketplace-de-servicos","face-recognition"].includes(p.slug)&&<section id="playground"><h2>{en?"API playground":"Playground de API"}</h2></section>}</LazyEngineering><DecisionRecords slug={p.slug} en={en}/></>:<LazyEngineering slug={p.slug} en={en} architectureOnly><section id="arquitetura"><h2>{en?"Architecture":"Arquitetura"}</h2><p>{meta.architecture}</p></section></LazyEngineering>}
 </div></AdvancedDetails>
 {source&&<CaseDossier project={p} en={en} url={url}/>}
 <div className="actions case-actions"><ProjectShare url={url} en={en}/><PrintCase en={en}/></div>
 </article><nav className="next-product" aria-label={en?"Other case studies":"Outros estudos de caso"}><a href={assetPath(prefix+"/projetos/"+next.slug+"/")} className="next-product-link"><span>{en?"Next project":"Próximo projeto"}</span><strong>{next.name}</strong><span aria-hidden="true">↗</span></a><Link prefetch={false} className="textlink case-return" href={prefix+"/projetos"}>{en?"All projects":"Todos os projetos"}</Link></nav></>;
}
