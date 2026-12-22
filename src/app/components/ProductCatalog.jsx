import Link from "next/link";
import Catalogo from "./Catalogo";
import CompactHomeProjects from "./CompactHomeProjects";
import CaseFilter from "./CaseFilter";
import {productOrder} from "../data/productExperience";
export default function ProductCatalog({projects,others,en=false}){
 const ordered=productOrder.map(slug=>projects.find(p=>p.slug===slug)).filter(Boolean);
 const featured=["bevans","foreword","guardsent","mercavilo","rm-control","devproof","face-recognition"];
 const remaining=ordered.filter(p=>!featured.includes(p.slug));
 return <div className="experience-catalog studio-catalog"><header className="catalog-intro"><Link prefetch={false} href={en?"/en":"/"} className="experience-back">← {en?"Home":"Início"}</Link><h1>{en?"Projects":"Projetos"}<span aria-hidden="true">.</span></h1><p>{en?"Browse my projects, applications, and case studies.":"Explore meus projetos, aplicações e estudos de caso."}</p></header>
 <section className="catalog-compact-projects studio-home" aria-label={en?"Featured projects":"Projetos em destaque"}><CompactHomeProjects projects={ordered} en={en} compact/></section>
 <details className="secondary-discovery"><summary>{en?"Other case studies":"Outros estudos de caso"}</summary><div className="catalog-extra-cases">{remaining.map(p=><article className="catalog-card" key={p.slug}><span className="kicker">{p.type}</span><h3><Link href={(en?"/en":"")+"/projetos/"+p.slug+"/"}>{p.name} ↗</Link></h3><p>{p.summary}</p></article>)}</div></details>
 <details className="secondary-discovery"><summary>{en?"Find case studies by technology":"Encontrar estudos de caso por tecnologia"}</summary><CaseFilter cases={ordered.map(({slug,name,type,summary})=>({slug,name,type,summary}))} en={en}/></details>
 <details className="secondary-discovery" open><summary>{en?"More GitHub projects":"Mais projetos no GitHub"}</summary><Catalogo projetos={others.filter(p=>!["Guardsent","Foreword","Mercavilo"].includes(p.nome))} en={en}/></details>
 </div>;
}
