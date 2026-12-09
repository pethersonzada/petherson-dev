import Link from "next/link";
import StaticImage from "./StaticImage";
import {caseImage} from "../data/caseImages";
const shortStack={bevans:["React Native","Spring Boot","PostgreSQL"],devproof:["Next.js","TypeScript","GitHub REST API"],"rm-control":["React","FastAPI","PostgreSQL"],"marketplace-de-servicos":["Next.js","Prisma","PostgreSQL"],"helpdesk-ti":["FastAPI","SQLite","Docker Compose"],"face-recognition":["Python","OpenCV","FastAPI"]};
const cover={bevans:["bevans-painel-atual","bevans-rota-clara"],devproof:["devproof-resume"],"rm-control":["rm-control-overview"],"marketplace-de-servicos":["marketplace"],"helpdesk-ti":["painel"],"face-recognition":["face-recognition-desktop"]};
export default function CatalogProjectCard({project:p,en=false}){
 const mobile=p.slug==="bevans",href=(en?"/en":"")+"/projetos/"+p.slug,images=cover[p.slug]??p.images.slice(0,1).map(([name])=>name);
 return <article className={"project project-identity identity-"+p.slug+" editorial-catalog-card"+(mobile?" editorial-catalog-feature":"")}>
  <div className={"project-visual editorial-cover"+(mobile?" editorial-cover-mobile":"")}>{images.map(name=><StaticImage key={name} {...caseImage(name,mobile)} alt={p.images.find(([n])=>n===name)?.[1]??p.name} sizes={mobile?"(max-width:759px) 42vw, 245px":"(max-width:759px) calc(100vw - 48px), 540px"}/>)}</div>
  <div className="project-content"><h3>{p.name}</h3><p>{p.summary}</p><p className="editorial-stack">{(shortStack[p.slug]??p.stack.slice(0,3)).join(" · ")}</p><div className="project-links"><Link prefetch={false} className="textlink" href={href} aria-label={(en?"View case ":"Ver case ")+p.name}>{en?"View case":"Ver case"} <span aria-hidden="true">↗</span></Link></div></div>
 </article>;
}
