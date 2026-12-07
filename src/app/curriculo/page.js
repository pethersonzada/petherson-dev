import ResumePaper from "../components/ResumePaper.mjs";
import { resumes } from "../data/resume.mjs";
import Link from "next/link";
import { pageMeta } from "../data/site";
import PrintResume from "../components/PrintResume";
import ResumeDownload from "../components/ResumeDownload";
export const metadata=pageMeta("Currículo | Miguel Petherson","Formação, experiência, competências e projetos de Miguel Petherson Silva.","/curriculo");
export default function Resume(){
 return <article className="resume-page">
  <div className="resume-tools actions"><Link href="/">← Portfólio</Link><PrintResume/><ResumeDownload fallback/></div>
  <ResumePaper data={resumes.pt}/>
 </article>;
}
