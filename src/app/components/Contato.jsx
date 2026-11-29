"use client";
import { sinalizar } from "./Medicao";
import { useState, useSyncExternalStore } from "react";
const subscribe=()=>()=>{};
const clientReady=()=>true;
const serverReady=()=>false;
const email = "pethersonzada@gmail.com";
export default function Contato({en=false}) {
  const [status, setStatus] = useState("");
  const ready=useSyncExternalStore(subscribe,clientReady,serverReady);
  async function copiar() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus(en?"Email copied.":"E-mail copiado.");
      sinalizar("email_copy");
    } catch {
      setStatus(en?"Select the address above to copy it manually.":"Selecione o endereço acima para copiar manualmente.");
    }
  }
  return (
    <section id="contato" className="contact">
      <p className="kicker">{en?"Professional contact":"Contato profissional"}</p>
      <h2>{en?"Get in touch":"Fale comigo"}</h2>
      <p>
        {en?"I am open to software development opportunities. Send me the job description or connect on LinkedIn.":"Estou aberto a oportunidades em desenvolvimento de software. Envie a descrição da vaga ou me chame no LinkedIn para conversarmos."}
      </p>
      <div className="actions">
        <a className="button primary" data-evento="email_click" href={`mailto:${email}`}>{email}</a>
        <button type="button" disabled={!ready} onClick={copiar}>
          {en?"Copy email":"Copiar e-mail"}
        </button>
        <a className="button" data-evento="linkedin_click" href="https://www.linkedin.com/in/pethersonzada">LinkedIn ↗</a>
      </div>
      <small role="status">{status}</small>
    </section>
  );
}
