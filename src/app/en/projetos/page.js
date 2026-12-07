import Link from "next/link";
import { englishCases, englishProjects } from "../../data/english";
import { pageMeta } from "../../data/site";
import CaseFilter from "../../components/CaseFilter";
import Catalogo from "../../components/Catalogo";
export const metadata=pageMeta("Projects | Miguel Petherson","Full-stack case studies, data projects, interfaces and automation.","/en/projetos");
export default function EnglishProjects(){return <div className="rota-catalog"><Link href="/en">← Home</Link><h1>Projects</h1><p className="lead">Explore applications, technologies and implementation decisions that demonstrate my practical development experience.</p><section><h2>Case studies</h2><CaseFilter cases={englishCases} en/></section><section><h2>Other projects</h2><Catalogo projetos={englishProjects} en/></section></div>;}
