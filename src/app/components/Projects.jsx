import {caseImage} from "../data/caseImages";
import Image from "./StaticImage";
import Link from "next/link";
export function ProjectCard({ project, en=false }) {
  return (
    <article className="project">
      <Link prefetch={false} href={`${en?"/en":""}/projetos/${project.slug}`} aria-label={(en?"Explore project ":"Explorar projeto ") + project.name} className={"project-visual"+(project.slug==="bevans"?" mobile-visual":"")}>
        {project.images.length?<Image {...caseImage(project.images[0][0],project.slug==="bevans")} alt="" sizes={project.slug==="bevans"?"(max-width:760px) 35vw,140px":"(max-width:760px) 90vw,360px"}/>:<span className="project-wordmark" aria-hidden="true"><strong>{project.name}</strong><small>{project.slug==="devproof"?"GitHub · TypeScript":project.slug==="face-capture"?"Python · OpenCV":"FastAPI · PostgreSQL"}</small></span>}
        {project.slug==="bevans" && <Image {...caseImage("bevans-notificacoes",true)} alt="" sizes="(max-width: 760px) 35vw, 140px"/>}
      </Link>
      <div className="project-content">
      <span className="kicker">{project.type}</span>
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
