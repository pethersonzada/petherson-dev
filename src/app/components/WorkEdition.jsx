import {assetPath} from "../data/assetPath";
import {productExperience} from "../data/productExperience";
import {ProductScreen} from "./ProductArtwork";
export default function WorkEdition({projects,en=false}){
 const prefix=en?"/en":"";
 return <div className="fold-edition">{projects.map((p,i)=>{
 const info=productExperience(p.slug,en),url=assetPath(prefix+"/projetos/"+p.slug+"/");
 return <article className="fold-work" data-product={p.slug} key={p.slug}>
 <a className="fold-work-image" href={url} aria-label={(en?"Explore ":"Explorar ")+p.name}>
 <div className="fold-image-plane"><ProductScreen project={p} name={info.cover[0]} eager={i===0} sizes="(max-width: 760px) 88vw, 960px"/>{p.slug==="bevans"&&<ProductScreen project={p} name={info.cover[1]} priority={false} sizes="(max-width: 760px) 35vw, 300px"/>}</div>
 <span className="fold-image-number" aria-hidden="true">{String(i+1).padStart(2,"0")}</span>
 </a>
 <div className="fold-work-copy"><p>{info.kind}</p><h2><a href={url}>{p.name} <span aria-hidden="true">↗</span></a></h2><p>{info.summary}</p></div>
 </article>})}</div>;
}
