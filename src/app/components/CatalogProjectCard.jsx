import Link from "next/link";
import StaticImage from "./StaticImage";
import {caseImage} from "../data/caseImages";
import {caseTechnologies} from "../data/caseTechnologies.mjs";
const cover={bevans:["bevans-painel-atual","bevans-rota-clara"],devproof:["devproof-resume"],"rm-control":["rm-control-overview"],"marketplace-de-servicos":["marketplace"],"helpdesk-ti":["painel"],"face-recognition":["face-recognition-desktop"]};
export default function CatalogProjectCard({project:p,en=false}){
 const mobile=p.slug==="bevans";
 const href=(en?"/en":"")+"/projetos/"+p.slug;
 const preferred=(cover[p.slug]??[]).flatMap(name=>p.images.filter(([file])=>file===name));
 const images=preferred.length?preferred:p.images.slice(0,1);
 return <article className={"project project-identity identity-"+p.slug+" editorial-catalog-card"+(mobile?" editorial-catalog-feature":"")}>
  {images.length>0&&<div className={"project-visual editorial-cover"+(mobile?" editorial-cover-mobile":"")}>{images.map(([name,caption])=><StaticImage key={name} {...caseImage(name,mobile)} alt={caption} sizes={mobile?"(max-width:759px) 42vw, 245px":"(max-width:759px) calc(100vw - 48px), 540px"}/>)}</div>}
  <div className="project-content"><h3>{p.name}</h3><p>{p.summary}</p><p className="editorial-stack">{(caseTechnologies[p.slug]?.summary??p.stack.slice(0,3)).join(" · ")}</p><div className="project-links"><Link prefetch={false} className="textlink" href={href} aria-label={(en?"View case ":"Ver case ")+p.name}>{en?"View case":"Ver case"}</Link></div></div>
 </article>;
}
