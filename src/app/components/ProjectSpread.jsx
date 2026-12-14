import {assetPath} from "../data/assetPath";
import {productExperience} from "../data/productExperience";
import {ProductScreen} from "./ProductArtwork";
const designs={bevans:"phones",devproof:"document","rm-control":"panorama","marketplace-de-servicos":"sequence","helpdesk-ti":"diptych","face-recognition":"parallel"};
export default function ProjectSpread({projects,en=false,catalog=false}){
 const prefix=en?"/en":"",Heading=catalog?"h2":"h3";
 return <div className="studio-spreads">{catalog&&<noscript><style>{".studio-catalog .case-deferred-placeholder{display:none}"}</style></noscript>}{projects.map((p,i)=>{
 const info=productExperience(p.slug,en),url=assetPath(prefix+"/projetos/"+p.slug+"/"),design=designs[p.slug];
 const names=p.slug==="rm-control"?[...info.cover,"rm-control-tickets"]:p.slug==="marketplace-de-servicos"?[...info.cover,"marketplace-timeline"]:info.cover;
 return <article className={"studio-spread spread-"+design} data-product={p.slug} key={p.slug}>
 <header className="spread-heading"><p>{info.kind}</p><Heading className="spread-title"><a href={url}>{p.name}<span aria-hidden="true"> ↗</span></a></Heading><p className="spread-summary">{info.summary}</p></header>
 <a className="spread-art" href={url} aria-label={(en?"Explore ":"Explorar ")+p.name} style={{viewTransitionName:"product-"+p.slug}}>
 {names.map((name,j)=><div key={name} className={"spread-screen spread-screen-"+j}><ProductScreen project={p} name={name} eager={catalog&&i===0} priority={catalog&&i===0&&j===0} secondaryPriority={catalog&&i===0?"auto":"low"} defer={catalog&&i>0} sizes={p.slug==="bevans"?"(max-width: 760px) calc((100vw - max(32px, 7vw) - 54px) / 3), 235px":p.slug==="devproof"?"(max-width: 760px) calc((100vw - max(32px, 7vw) - 32px) * .88), 780px" : p.slug==="rm-control"&&j>0?"(max-width: 760px) calc(100vw - max(32px, 7vw)), (max-width: 1580px) calc((100vw - max(32px, 7vw) - 18px) / 2), 731px":"(max-width: 760px) calc(100vw - max(32px, 7vw)), 1000px"}/></div>)}
 </a><a className="spread-link" href={url}>{en?"View project":"Ver projeto"} <span aria-hidden="true">↗</span></a>
 </article>})}</div>;
}
