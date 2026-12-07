import { notFound } from "next/navigation";
import { cases } from "../../data/cases";
import { pageMeta } from "../../data/site";
import CasePage from "../../components/CasePage";
export const dynamicParams=false;
export function generateStaticParams(){return cases.map(({slug})=>({slug}));}
async function getCase(params){const {slug}=await params;const p=cases.find(c=>c.slug===slug);if(!p)notFound();return p;}
export async function generateMetadata({params}){const p=await getCase(params);return pageMeta(p.name+" | Estudo de caso | Miguel Petherson",p.summary,"/projetos/"+p.slug);}
export default async function Case({params}){return <CasePage project={await getCase(params)} projects={cases} en={false}/>;}
