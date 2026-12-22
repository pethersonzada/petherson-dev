import {notFound} from "next/navigation";
import {cases} from "../../data/cases";
import {projectBriefs} from "../../data/projectBriefs";
import {pageMeta} from "../../data/site";
import CasePage from "../../components/CasePage";
import ProjectBriefPage from "../../components/ProjectBriefPage";
export const dynamicParams=false;
export function generateStaticParams(){return [...cases.map(({slug})=>({slug})),...Object.keys(projectBriefs).map(slug=>({slug}))];}
export async function generateMetadata({params}){const {slug}=await params;const p=cases.find(c=>c.slug===slug)||projectBriefs[slug];if(!p)notFound();return pageMeta(p.name+" | Miguel Petherson",p.summary||p.problem[0],"/projetos/"+slug);}
export default async function Case({params}){const {slug}=await params;if(projectBriefs[slug])return <ProjectBriefPage slug={slug}/>;const p=cases.find(c=>c.slug===slug);if(!p)notFound();return <CasePage project={p} projects={cases}/>;}