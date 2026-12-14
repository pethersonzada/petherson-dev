import {assetPath} from "../data/assetPath";
import {productExperience} from "../data/productExperience";
import {ProductScreen} from "./ProductArtwork";
export default function WorkEdition({projects,en=false}){
 const prefix=en?"/en":"";
 return <div className="fold-edition">{projects.map((p,i)=>{
 const info=productExperience(p.slug,en),url=assetPath(prefix+"/projetos/"+p.slug+"/"),screens=info.cover;
 return <article className="fold-work" data-product={p.slug} key={p.slug}>
 <div className="fold-scroll-frame"><div className="fold-scene-field" aria-hidden="true"><i/><i/></div><a className="fold-work-image" href={url} aria-label={(en?"Explore ":"Explorar ")+p.name} style={{viewTransitionName:"product-"+p.slug}}>
 <div className="fold-image-plane">{screens.map((name,j)=><div className={"fold-leaf fold-leaf-"+j} key={name}><ProductScreen project={p} name={name} eager={i===0&&j===0} priority={i===0&&j===0} sizes={p.slug==="bevans"?"(max-width: 760px) 30vw, 300px":"(max-width: 760px) 88vw, 850px"}/></div>)}</div>
 <span className="fold-scene-crease" aria-hidden="true"/><span className="fold-image-number" aria-hidden="true">{String(i+1).padStart(2,"0")}</span>
 </a></div>
 <div className="fold-work-copy"><p>{info.kind}</p><h2><a href={url}>{p.name} <span aria-hidden="true">↗</span></a></h2><p>{info.summary}</p></div>
 </article>})}</div>;
}
