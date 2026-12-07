import ResumePaper from "../../components/ResumePaper.mjs";
import { resumes } from "../../data/resume.mjs";
import Link from "next/link";
import { pageMeta } from "../../data/site";
import PrintResume from "../../components/PrintResume";
import ResumeDownload from "../../components/ResumeDownload";
export const metadata=pageMeta("Resume | Miguel Petherson","Miguel Petherson Silva: education, experience, skills and projects.","/en/curriculo");
export default function EnglishResume(){return <article className="resume-page"><div className="resume-tools actions"><Link href="/en">← Portfolio</Link><PrintResume en/><ResumeDownload en fallback/></div><ResumePaper data={resumes.en}/></article>;}
