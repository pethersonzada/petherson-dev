import {notFound} from "next/navigation";
import {englishCases} from "../../../data/english";
import {projectBriefs} from "../../../data/projectBriefs";
import {pageMeta} from "../../../data/site";
import CasePage from "../../../components/CasePage";
import ProjectBriefPage from "../../../components/ProjectBriefPage";
export const dynamicParams=false;
export function generateStaticParams(){return [...englishCases.map(({slug})=>({slug})),...Object.keys(projectBriefs).map(slug=>({slug}))];}
export async function generateMetadata({params}){const {slug}=await params;const p=englishCases.find(c=>c.slug===slug)||projectBriefs[slug];if(!p)notFound();return pageMeta(p.name+(projectBriefs[slug]?" | Project | Miguel Petherson":" | Miguel Petherson"),p.summary||p.problem[1],"/en/projetos/"+slug);}
export default async function Case({params}){const {slug}=await params;if(projectBriefs[slug])return <ProjectBriefPage slug={slug} en/>;const p=englishCases.find(c=>c.slug===slug);if(!p)notFound();return <CasePage project={p} projects={englishCases} en/>;}