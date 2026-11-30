import {caseImage} from "../data/caseImages";
import Image from "./StaticImage";
import Link from "next/link";
import {MotifDrawing} from "./ProjectMotif";
export function ProjectCard({ project, en=false, route=false }) {
  return (
    <article className={"project project-identity identity-"+project.slug+(route?" route-stop route-"+project.slug:"")} data-route-stop={route?(project.slug==="devproof"?"02":"03"):undefined}>
      <Link prefetch={false} href={`${en?"/en":""}/projetos/${project.slug}`} aria-label={(en?"Explore project ":"Explorar projeto ") + project.name + (route&&project.slug==="devproof"?(en?" — Dossier 02 / DevProof":" — Dossiê 02 / DevProof"):"")} className={"project-visual"+(project.slug==="bevans"?" mobile-visual":"")}>
        {project.images.length?<Image {...caseImage(route&&project.slug==="devproof"?"devproof-resume":project.images[0][0],project.slug==="bevans")} alt={route&&project.slug==="devproof"?(en?"DevProof resume editor with demonstration data":"Editor de currículo do DevProof com dados demonstrativos"):project.slug==="face-recognition"||route?project.images[0][1]:""} sizes={project.slug==="bevans"?"(max-width:760px) 35vw,140px":"(max-width:760px) 90vw,360px"}/>:<span className="project-wordmark" aria-hidden="true"><strong>{project.name}</strong></span>}
        {route&&project.slug==="devproof"&&<span className="route-stamp" aria-hidden="true">{en?"DOSSIER":"DOSSIÊ"}<br/>02 / DEVPROOF</span>}
        {project.slug==="bevans" && <Image {...caseImage("bevans-notificacoes",true)} alt="" sizes="(max-width: 760px) 35vw, 140px"/>}
      </Link>
      <div className="project-content">
      {!route&&<div className="catalog-motif" aria-hidden="true"><MotifDrawing slug={project.slug}/></div>}<span className="kicker">{route?(project.slug==="devproof"?(en?"02 / Career tools":"02 / Ferramenta de carreira"):(en?"03 / Service marketplace":"03 / Plataforma de serviços")):project.type}</span>
      <h3>
        <Link prefetch={false} href={`${en?"/en":""}/projetos/${project.slug}`}>{project.name}</Link>
      </h3>
      <p>{project.summary}</p>
      <ul className="project-tags" aria-label={en?"Technologies":"Tecnologias"}>{project.stack.slice(0, 5).map(tech => <li key={tech}>{tech}</li>)}</ul>
      <div className="project-links"><Link prefetch={false} className="textlink" href={`${en?"/en":""}/projetos/${project.slug}`}>
        {en?"View case":"Ver case"} {project.name} →
      </Link><a className="textlink" data-evento="github_click" href={project.links.find(([,url])=>url.startsWith("https://github.com/"))?.[1]}>{en?"Source ↗":"Código ↗"}</a></div>
      </div>
    </article>
  );
}
