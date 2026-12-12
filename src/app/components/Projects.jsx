import {caseImage} from "../data/caseImages";
import Image from "./StaticImage";
import Link from "next/link";
import {MotifDrawing} from "./ProjectMotif";
import {caseStatus} from "../data/caseStatus";
const featuredCopy={
 bevans:{description:["App de transporte universitário por vans.","Android app for university van transportation."],stack:["React Native","Spring Boot","PostgreSQL"],images:["bevans-painel-atual","bevans-rota-clara"],alt:[["Painel do motorista no app Android","Driver dashboard in the Android app"],["Percurso e paradas no app Android","Route and stops in the Android app"]]},
 devproof:{description:["Repositórios viram evidências para currículos.","Turns repositories into evidence for resumes."],stack:["Next.js","TypeScript","GitHub API"],images:["devproof-resume"],alt:[["Editor de currículo com dados demonstrativos","Resume editor with demonstration data"]]},
 "marketplace-de-servicos":{description:["Pedidos, orçamentos e reservas de serviços.","Service requests, quotes and bookings."],stack:["Next.js","PostgreSQL","Prisma"],images:["marketplace"],alt:[["Catálogo de serviços em ambiente de teste","Service catalog in a test environment"]]}
};
function HomeProjectCard({project,en}){
 const data=featuredCopy[project.slug],flagship=project.slug==="bevans",i=en?1:0;
 const stop=flagship?"01":project.slug==="devproof"?"02":"03";
 const href=(en?"/en":"")+"/projetos/"+project.slug;
 return <article id={flagship?"bevans":undefined} className={"project project-identity route-stop route-"+project.slug+" identity-"+project.slug+(flagship?" flagship career-flagship":"")} data-route-stop={stop}>
  <div className={"project-visual"+(flagship?" bevans-showcase":"")}>
   {data.images.map((image,index)=>{
    const firstShowcaseImage=flagship&&index===0;
    return <Image key={image} {...caseImage(image,flagship)} alt={data.alt[index][i]}
     loading={firstShowcaseImage?"eager":"lazy"} fetchPriority={firstShowcaseImage?"high":"low"}
     sizes={flagship?"(max-width:759px) calc((100vw - 64px) / 2), (max-width:1100px) 23vw, 240px":"(max-width:759px) calc(100vw - 32px), 560px"}/>;
   })}
  </div>
  <div className="project-content">
   <h3 id={flagship?"flagship-title":undefined}>{project.name}</h3>
   <p className="project-description">{data.description[i]}</p>
   <p className="project-status-line">{flagship?(en?"Pilot in validation":"Piloto em validação"):caseStatus(project.slug,en).label}</p>
   <ul className="project-tags" aria-label={en?"Technologies":"Tecnologias"}>{data.stack.map(tech=><li key={tech}>{tech}</li>)}</ul>
   <div className="project-links"><Link prefetch={false} className="textlink" href={href} aria-label={(en?"View project ":"Ver projeto ")+project.name}>{en?"View project":"Ver projeto"}</Link></div>
  </div>
 </article>;
}
export function ProjectCard({project,en=false,route=false}){
 if(route)return <HomeProjectCard project={project} en={en}/>;
 const href=(en?"/en":"")+"/projetos/"+project.slug;
 return <article className={"project project-identity identity-"+project.slug}>
  <Link prefetch={false} href={href} aria-label={(en?"Explore project ":"Explorar projeto ")+project.name} className={"project-visual"+(project.slug==="bevans"?" mobile-visual":"")}>
   {project.images.length?<Image {...caseImage(project.images[0][0],project.slug==="bevans")} alt={project.slug==="face-recognition"?project.images[0][1]:""} sizes={project.slug==="bevans"?"(max-width:760px) 35vw,140px":"(max-width:760px) calc(100vw - 92px),360px"}/>:<span className="project-wordmark" aria-hidden="true"><strong>{project.name}</strong></span>}
   {project.slug==="bevans"&&<Image {...caseImage("bevans-notificacoes",true)} alt="" sizes="(max-width:760px) 35vw,140px"/>}
  </Link>
  <div className="project-content">
   <div className="catalog-motif" aria-hidden="true"><MotifDrawing slug={project.slug}/></div><span className="kicker">{project.type}</span>
   <h3><Link prefetch={false} href={href}>{project.name}</Link></h3>
   <p>{project.summary}</p><p className="project-status-line"><span className="case-status">{caseStatus(project.slug,en).label}</span></p>
   <ul className="project-tags" aria-label={en?"Technologies":"Tecnologias"}>{project.stack.slice(0,5).map(tech=><li key={tech}>{tech}</li>)}</ul>
   <div className="project-links"><Link prefetch={false} className="textlink" href={href}>{en?"View case":"Ver case"} {project.name}</Link><a className="textlink" data-evento="github_click" href={project.links.find(([,url])=>url.startsWith("https://github.com/"))?.[1]}>{en?"Source":"Código"}</a></div>
  </div>
 </article>;
}
