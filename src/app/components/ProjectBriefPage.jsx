import Link from "next/link";
import {projectBriefs} from "../data/projectBriefs";
export default function ProjectBriefPage({slug,en=false}){
 const p=projectBriefs[slug],i=en?1:0,prefix=en?"/en":"";
 return <article className="project-brief"><Link href={prefix+"/projetos"} className="experience-back">← {en?"All projects":"Todos os projetos"}</Link>
 <header className="project-brief-header"><p className="experience-label">{p.category[i]}</p><h1>{p.name}</h1><p>{p.problem[i]}</p><span>{p.status[i]}</span></header>
 <div className="project-brief-grid"><section><h2>{en?"My contribution":"Minha contribuição"}</h2><p>{p.built[i]}</p></section><section><h2>{en?"Current state":"Estado atual"}</h2><p>{p.limits[i]}</p></section><section><h2>{en?"Technical details":"Detalhes técnicos"}</h2><p>{p.stack}</p><h3>{en?"Verification":"Verificação"}</h3><p>{p.tests[i]}</p></section><section><h2>{en?"Source and documentation":"Código e documentação"}</h2>{p.repos.map(repo=><p key={repo}><a href={"https://github.com/pethersonzada/"+repo}>{repo} ↗</a></p>)}</section></div>
 <Link className="project-brief-return" href={prefix+"/projetos"}>← {en?"Back to all projects":"Voltar para todos os projetos"}</Link></article>;
}