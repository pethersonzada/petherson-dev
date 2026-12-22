import {assetPath} from "../data/assetPath";
import {productExperience} from "../data/productExperience";
import {ProductScreen} from "./ProductArtwork";
import {projetos} from "../data/projetos";
import {englishProjects} from "../data/english";
export const homeProjectSlugs=["bevans","foreword","guardsent","mercavilo","rm-control","devproof","face-recognition"];
const external={foreword:"Foreword",guardsent:"Guardsent",mercavilo:"Mercavilo"};
export default function CompactHomeProjects({projects,en=false}){
 const other=en?englishProjects:projetos,prefix=en?"/en":"";
 return <div className="home-project-list">{homeProjectSlugs.map(slug=>{
  const project=projects.find(p=>p.slug===slug),extra=external[slug]&&other.find(p=>p.nome===external[slug]);
  if(!project&&!extra)throw Error("Missing project "+slug);
  const info=project?productExperience(slug,en):null,title=project?project.name:extra.nome;
  const href=project?assetPath(prefix+"/projetos/"+slug+"/"):extra.url;
  return <article className="home-project-row" data-product={slug} key={slug}>
   <a className="home-project-thumbnail" href={href} aria-label={(en?"Open ":"Abrir ")+title}>{project?<ProductScreen project={project} name={info.cover[0]} sizes="76px"/>:<span className={"home-project-monogram monogram-"+slug} aria-hidden="true">{title[0]}</span>}</a>
   <div className="home-project-information"><h3><a href={href}>{title}<span aria-hidden="true"> ↗</span></a></h3><p>{project?info.summary:extra.resumo}</p><span className="home-project-category">{project?info.kind:extra.grupo}</span></div>
  </article>;
 })}</div>;
}