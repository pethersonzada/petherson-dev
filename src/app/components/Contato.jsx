import CopyEmail from "./CopyEmail";
import {CONTACT_EMAIL} from "../data/contact.mjs";
export default function Contato({en=false}){
 return <section id="contato" className="contact">
 <p className="kicker">{en?"Professional contact":"Contato profissional"}</p>
 <h2>{en?"Get in touch":"Fale comigo"}</h2>
 <p>{en?"Send me the job description or connect on LinkedIn to discuss how I can contribute.":"Envie a descrição da vaga ou me chame no LinkedIn para conversarmos sobre como posso contribuir."}</p>
 <div className="actions"><a className="button primary" data-evento="email_click" href={"mailto:"+CONTACT_EMAIL}>{CONTACT_EMAIL}</a><CopyEmail en={en}/><a className="button" data-evento="linkedin_click" href="https://www.linkedin.com/in/pethersonzada">LinkedIn ↗</a></div>
 </section>;
}
