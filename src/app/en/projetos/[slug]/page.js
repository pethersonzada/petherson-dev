import Link from "next/link";
import { notFound } from "next/navigation";
import { englishCases } from "../../../data/english";
import { pageMeta } from "../../../data/site";
import ArchitectureMap from "../../../components/ArchitectureMap";
import ProjectGallery from "../../../components/ProjectGallery";
import DemoBevans from "../../../components/DemoBevans";
import EngineeringLab from "../../../components/EngineeringLab";
export const dynamicParams=false;
export function generateStaticParams(){return englishCases.map(({slug})=>({slug}));}
async function getCase(params){const {slug}=await params;const p=englishCases.find(c=>c.slug===slug);if(!p)notFound();return p;}
export async function generateMetadata({params}){const p=await getCase(params);return pageMeta(p.name,p.summary,"/en/projetos/"+p.slug);}
export default async function EnglishCase({params}){const p=await getCase(params);const mobile=p.slug==="bevans";return <><Link href="/en/projetos">← All projects</Link><article className="case"><header><p className="kicker">{p.type}</p><h1>{p.name}</h1><p className="lead">{p.summary}</p><p className="stack">{p.stack.join(" · ")}</p><div className="actions">{p.links.slice(0,2).map(([label,url])=><a className="button" key={url} href={url} data-evento={new URL(url).hostname==="github.com"?"github_click":"demo_click"}>{label} ↗</a>)}</div></header><nav className="case-navigation" aria-label="On this page"><a href="#arquitetura">Architecture</a>{mobile&&<a href="#demonstracao">Demonstration</a>}<a href="#laboratorio">Interactive flow</a><a href="#decisoes">Technical decisions</a><a href="#telas">Screenshots</a><a href="#codigo">Source</a></nav><ArchitectureMap slug={p.slug} en/>{mobile&&<DemoBevans en/>}<EngineeringLab slug={p.slug} en/><section id="telas"><h2>Project screenshots</h2><ProjectGallery images={p.images} mobile={mobile} en/></section><div className="casebody" id="decisoes"><h2 className="case-story-title">Problem, architecture, decisions and lessons learned</h2>{p.sections.map(([title,body])=><section key={title}><h2>{title}</h2><p>{body}</p></section>)}</div><section id="codigo"><h2>Source and demonstration</h2><div className="actions">{p.links.map(([label,url])=><a className="textlink" key={url} href={url} data-evento={new URL(url).hostname==="github.com"?"github_click":"demo_click"}>{label} ↗</a>)}</div></section></article><nav className="actions" aria-label="Other case studies">{englishCases.filter(c=>c.slug!==p.slug).map(c=><Link key={c.slug} href={"/en/projetos/"+c.slug}>{c.name} →</Link>)}</nav></>;}
