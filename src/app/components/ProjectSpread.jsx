import {assetPath} from "../data/assetPath";
import {productExperience} from "../data/productExperience";
import {ProductScreen} from "./ProductArtwork";
const designs={bevans:"phones",devproof:"document","rm-control":"panorama","marketplace-de-servicos":"sequence","helpdesk-ti":"diptych","face-recognition":"parallel"};
export default function ProjectSpread({projects,en=false}){
 const prefix=en?"/en":"";
 return <div className="studio-spreads">{projects.map((p,i)=>{
 const info=productExperience(p.slug,en),url=assetPath(prefix+"/projetos/"+p.slug+"/"),design=designs[p.slug];
 const names=p.slug==="rm-control"?[...info.cover,"rm-control-tickets"]:p.slug==="marketplace-de-servicos"?[...info.cover,"marketplace-timeline"]:info.cover;
 return <article className={"studio-spread spread-"+design} data-product={p.slug} key={p.slug}>
 <header className="spread-heading"><p>{info.kind}</p><h3><a href={url}>{p.name}<span aria-hidden="true"> ↗</span></a></h3><p className="spread-summary">{info.summary}</p></header>
 <a className="spread-art" href={url} aria-label={(en?"Explore ":"Explorar ")+p.name} style={{viewTransitionName:"product-"+p.slug}}>
 {names.map((name,j)=><div key={name} className={"spread-screen spread-screen-"+j}><ProductScreen project={p} name={name} eager={i===0&&j===0} priority={i===0&&j===0} sizes={p.slug==="bevans"?"(max-width: 760px) 36vw, 320px":"(max-width: 760px) 90vw, 1000px"}/></div>)}
 </a><a className="spread-link" href={url}>{en?"View project":"Ver projeto"} <span aria-hidden="true">↗</span></a>
 </article>})}</div>;
}
