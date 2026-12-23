import Link from "next/link";
import CompactHomeProjects from "./CompactHomeProjects";
import {productOrder} from "../data/productExperience";
export default function ProductCatalog({projects,en=false}){
 const ordered=productOrder.map(slug=>projects.find(p=>p.slug===slug)).filter(Boolean);
 const selected=ordered.filter(p=>["helpdesk-ti","marketplace-de-servicos"].includes(p.slug));
 return <div className="experience-catalog studio-catalog catalog-visual"><header className="catalog-intro"><Link prefetch={false} href={en?"/en":"/"} className="experience-back">← {en?"Home":"Início"}</Link><h1>{en?"Projects":"Projetos"}<span aria-hidden="true">.</span></h1><p>{en?"A visual overview of what I build, from mobile applications to full-stack systems.":"Uma visão visual do que construo, de aplicativos móveis a sistemas completos."}</p></header>
 <section className="catalog-compact-projects studio-home" aria-label={en?"Selected projects":"Projetos selecionados"}><CompactHomeProjects projects={ordered} en={en} compact visual/></section>
 <section className="catalog-curated-more" aria-label={en?"More case studies":"Mais estudos de caso"}><h2>{en?"More case studies":"Mais estudos de caso"}</h2><div className="catalog-extra-cases">{selected.map(p=><article className="catalog-card" key={p.slug}><span className="kicker">{p.type}</span><h3><Link href={(en?"/en":"")+"/projetos/"+p.slug+"/"}>{p.name} ↗</Link></h3><p>{p.summary}</p></article>)}</div></section></div>;
}