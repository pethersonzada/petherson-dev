import { existsSync } from "node:fs";
import { join } from "node:path";
import { resumes } from "../data/resume.mjs";
import { assetPath } from "../data/assetPath";

// The production build must generate and validate both PDFs before Next runs.
// In development the print-ready HTML remains usable even before generation.
export default function ResumeDownload({en=false, fallback=false, compact=false}) {
 const file=resumes[en?"en":"pt"].filename;
 if(process.env.NODE_ENV!=="production" && !existsSync(join(process.cwd(),"public",file))) return fallback ? <p className="resume-fallback">{en?"A print-ready Resume is available below.":"O currículo abaixo está pronto para impressão ou para salvar em PDF."}</p> : null;
 return <a className="button" href={assetPath("/"+file)} download data-evento="resume_download">{compact?(en?"Download Resume":"Baixar currículo"):(en?"Download Resume PDF ↓":"Baixar currículo PDF ↓")}</a>;
}
