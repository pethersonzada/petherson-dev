import Link from "next/link";
import Catalogo from "./Catalogo";
import ProjectSpread from "./ProjectSpread";
import CaseFilter from "./CaseFilter";
import {productOrder} from "../data/productExperience";
export default function ProductCatalog({projects,others,en=false}){
 const ordered=productOrder.map(slug=>projects.find(p=>p.slug===slug)).filter(Boolean);
 return <div className="experience-catalog studio-catalog"><header className="catalog-intro"><Link prefetch={false} href={en?"/en":"/"} className="experience-back">← {en?"Home":"Início"}</Link><h1>{en?"Projects":"Projetos"}<span aria-hidden="true">.</span></h1><p>{en?"Six products, different problems. Explore the interfaces and the work behind each one.":"Seis produtos, problemas diferentes. Explore as interfaces e o trabalho por trás de cada um."}</p></header>
 <section className="showcase-section" aria-label={en?"Case studies":"Estudos de caso"}><ProjectSpread projects={ordered} en={en} catalog/></section>
 <details className="secondary-discovery"><summary>{en?"Find projects by technology":"Encontrar projetos por tecnologia"}</summary><CaseFilter cases={ordered.map(({slug,name,type,summary})=>({slug,name,type,summary}))} en={en}/></details>
 <details className="secondary-discovery"><summary>{en?"Other projects":"Outros projetos"}</summary><Catalogo projetos={others} en={en}/></details>
 </div>;
}
