import {assetPath} from "../data/assetPath";
import {ProductScreen} from "./ProductArtwork";
import {productExperience} from "../data/productExperience";
import {projetos} from "../data/projetos";
import {englishProjects} from "../data/english";
export const homeProjectSlugs=["bevans","foreword","guardsent","mercavilo","rm-control","devproof","face-recognition"];
const iconExtension={foreword:"svg",guardsent:"svg",devproof:"svg"};
function ProjectIcon({slug}){
 const extension=iconExtension[slug]||"png";
 // BeVans and Face Recognition name their asset variants by background theme.
 const themeNamedAsset=slug==="bevans"||slug==="face-recognition";
 const lightAsset=themeNamedAsset?"light":"dark";
 const darkAsset=themeNamedAsset?"dark":"light";
 return <span className="home-project-icon" aria-hidden="true"><img className="home-project-icon-light" src={assetPath("/project-icons/"+slug+"-"+lightAsset+"."+extension)} alt="" width="64" height="64" loading="lazy"/><img className="home-project-icon-dark" src={assetPath("/project-icons/"+slug+"-"+darkAsset+"."+extension)} alt="" width="64" height="64" loading="lazy"/></span>;
}
const external={foreword:"Foreword",guardsent:"Guardsent",mercavilo:"Mercavilo"};
export default function CompactHomeProjects({projects,en=false,slugs=homeProjectSlugs,compact=false,visual=false}){
 const other=en?englishProjects:projetos,prefix=en?"/en":"";
 return <div className={"home-project-list"+(compact?" home-project-list-catalog":"")+(visual?" project-visual-grid":"")}>{slugs.map(slug=>{
  const project=projects.find(p=>p.slug===slug),extra=external[slug]&&other.find(p=>p.nome===external[slug]);
  if(!project&&!extra)throw Error("Missing project "+slug);
  const info=project?productExperience(slug,en):null,title=project?project.name:extra.nome;
  const href=assetPath(prefix+"/projetos/"+slug+"/");
  const preview=project&&["bevans","devproof","rm-control","face-recognition"].includes(slug)?info.cover[0]:null;
  return <article className="home-project-row" data-product={slug} key={slug}>
   {visual&&<a className={"project-visual-art"+(preview?" has-preview":"")} href={href} aria-label={(en?"Explore ":"Explorar ")+title}>{preview?<ProductScreen project={project} name={preview} sizes="(max-width: 760px) 90vw, (max-width: 1200px) 45vw, 520px"/>:<span className="project-visual-monogram" aria-hidden="true">{title.slice(0,2).toUpperCase()}</span>}<span className="project-visual-art-arrow" aria-hidden="true">↗</span></a>}
   <a className="home-project-thumbnail" href={href} aria-label={(en?"Open ":"Abrir ")+title}><ProjectIcon slug={slug}/></a>
   <div className="home-project-information"><h3><a href={href}>{title}<span aria-hidden="true"> ↗</span></a></h3><p>{project?info.summary:extra.resumo}</p><span className="home-project-category">{project?info.kind:extra.grupo}</span></div>
  </article>;
 })}</div>;
}