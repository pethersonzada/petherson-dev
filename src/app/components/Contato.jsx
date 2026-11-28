"use client";
import { sinalizar } from "./Medicao";
import { useState } from "react";
const email = "pethersonzada@gmail.com";
export default function Contato() {
  const [status, setStatus] = useState("");
  async function copiar() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("E-mail copiado.");
      sinalizar("email_copy");
    } catch {
      setStatus("Selecione o endereço acima para copiar manualmente.");
    }
  }
  return (
    <section id="contato" className="contact">
      <p className="kicker">Contato profissional</p>
      <h2>Fale comigo</h2>
      <p>
        Estou aberto a oportunidades em desenvolvimento de software. Envie a descrição da vaga ou me chame no LinkedIn para conversarmos.
      </p>
      <div className="actions">
        <a className="button primary" data-evento="email_click" href={`mailto:${email}`}>{email}</a>
        <button type="button" onClick={copiar}>
          Copiar e-mail
        </button>
        <a className="button" data-evento="linkedin_click" href="https://www.linkedin.com/in/pethersonzada">LinkedIn ↗</a>
      </div>
      <small role="status">{status}</small>
    </section>
  );
}
