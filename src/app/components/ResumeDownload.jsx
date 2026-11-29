import { existsSync,readFileSync } from "node:fs";
import { join } from "node:path";
import { createHash } from "node:crypto";
const file="Miguel-Petherson-Curriculo.pdf";
const approved="4f32c5e5520b0e8dc17b19e50132cff4f5c8364db77798a664dbad50903ea6f9";
export default function ResumeDownload({en=false, fallback=false}){
  const path=join(process.cwd(),"public",file);
  if(!existsSync(path) || createHash("sha256").update(readFileSync(path)).digest("hex")!==approved) return fallback ? <p className="resume-fallback">{en?"The verified PDF is not yet available. Use the print / save option above.":"PDF verificado ainda indisponível. Use a opção de imprimir ou salvar em PDF."}</p> : null;
  return <a className="button" href={"/"+file} download data-evento="resume_download">{en?"Download résumé PDF (PT-BR) ↓":"Baixar currículo PDF ↓"}</a>;
}
