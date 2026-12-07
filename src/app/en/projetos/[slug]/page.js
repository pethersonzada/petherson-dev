import { notFound } from "next/navigation";
import { englishCases } from "../../../data/english";
import { pageMeta } from "../../../data/site";
import CasePage from "../../../components/CasePage";
export const dynamicParams=false;
export function generateStaticParams(){return englishCases.map(({slug})=>({slug}));}
async function getCase(params){const {slug}=await params;const p=englishCases.find(c=>c.slug===slug);if(!p)notFound();return p;}
export async function generateMetadata({params}){const p=await getCase(params);return pageMeta(p.name+" | Case study | Miguel Petherson",p.summary,"/en/projetos/"+p.slug);}
export default async function Case({params}){return <CasePage project={await getCase(params)} projects={englishCases} en={true}/>;}
