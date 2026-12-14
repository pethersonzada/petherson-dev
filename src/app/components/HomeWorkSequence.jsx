import {assetPath} from "../data/assetPath";
import {productExperience} from "../data/productExperience";
import {ProductScreen} from "./ProductArtwork";
const fields={bevans:"mobile",devproof:"layered","rm-control":"wide","marketplace-de-servicos":"offset","helpdesk-ti":"paired","face-recognition":"split"};
export default function HomeWorkSequence({projects,en=false}){
 const prefix=en?"/en":"";
 return <div className="home-sequence">{projects.map((p,i)=>{
 const info=productExperience(p.slug,en),url=assetPath(prefix+"/projetos/"+p.slug+"/");
 return <article className={"home-work-scene scene-"+fields[p.slug]} data-product={p.slug} key={p.slug}>
 <header className="home-scene-caption"><div><p>{info.kind}</p><h3><a href={url}>{p.name} <span aria-hidden="true">↗</span></a></h3></div><p>{info.summary}</p></header>
 <a className="home-scene-art" href={url} aria-label={(en?"Explore ":"Explorar ")+p.name} style={{viewTransitionName:"product-"+p.slug}}>
 <div className="home-scene-screens">{info.cover.map((name,j)=><div className={"home-scene-screen screen-"+j} key={name}><ProductScreen project={p} name={name} eager={i===0&&j===0} priority={i===0&&j===0} sizes={p.slug==="bevans"?"(max-width: 760px) 34vw, 320px":"(max-width: 760px) 88vw, 1000px"}/></div>)}</div>
 </a></article>})}</div>;
}
