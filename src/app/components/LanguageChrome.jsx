"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import ThemeSwitch from "./ThemeSwitch";
import Contato from "./Contato";
import QuickNav from "./QuickNav";

export function useLanguage() {
 const path=usePathname() || "/";
 const en=path==="/en" || path.startsWith("/en/");
 const pt=en?(path.slice(3)||"/"):path;
 return {en,pt,english:pt==="/" ? "/en" : "/en"+pt,home:en?"/en":"/"};
}
export function Header({projects,englishProjects}){
 const {en,pt,english,home}=useLanguage();
 useEffect(()=>{
  document.documentElement.lang=en?"en":"pt-BR";
 },[en]);
 function save(language){try{localStorage.setItem("portfolio:language",language);}catch{}}
 useEffect(()=>{
  if(en){save("en");return;}
  // A direct deep link is authoritative; restore the preference only on the home page.
  if(pt==="/"){try{if(localStorage.getItem("portfolio:language")==="en")location.replace("/en"+location.hash);}catch{}}
 },[en,pt]);
 return <>
 <a className="skip" href="#conteudo">{en?"Skip to content":"Pular para o conteúdo"}</a>
 <header className="bar wrap">
  <Link prefetch={false} className="brand" href={home} aria-label={en?"petherson. Miguel Petherson, home":"petherson. Miguel Petherson, início"}><svg className="brand-mark" aria-hidden="true" width="39" height="39" viewBox="0 0 64 64"><rect x="1" y="1" width="62" height="62" rx="15" fill="currentColor"/><path d="M12 45V19h7l10 14 10-14h7v26h-7V30L29 43 19 30v15Z" fill="var(--bg)"/><circle cx="53" cy="45" r="5" fill="var(--amber)"/></svg><span className="brand-name">petherson<span>.</span></span></Link>
  <nav aria-label={en?"Main navigation":"Principal"}><Link prefetch={false} href={en?"/en/projetos":"/projetos"}>{en?"Projects":"Projetos"}</Link><Link prefetch={false} href={home+"#servicos"}>{en?"Collaboration":"Colaboração"}</Link><Link prefetch={false} href={home+"#sobre"}>{en?"About":"Sobre"}</Link><Link prefetch={false} href={en?"/en/curriculo":"/curriculo"}>{en?"Resume":"Currículo"}</Link><a data-evento="contact_click" href="#contato">{en?"Contact":"Contato"}</a></nav>
  <div className="header-controls"><div className="language-switch" role="group" aria-label={en?"Language":"Idioma"}><Link prefetch={false} href={pt} lang="pt-BR" aria-label="PT Português" aria-current={!en?"true":undefined} onClick={()=>save("pt-BR")}>PT</Link><Link prefetch={false} href={english} lang="en" aria-label="EN English" aria-current={en?"true":undefined} onClick={()=>save("en")}>EN</Link></div><ThemeSwitch en={en}/><QuickNav key={String(en)} en={en} home={home} pt={pt} english={english} projects={en?englishProjects:projects}/></div>
 </header></>;
}
export function Contact(){const {en}=useLanguage();return <Contato key={String(en)} en={en}/>;}
export function Footer(){const {en}=useLanguage();return <footer className="wrap bar"><div><span>© {new Date().getFullYear()} Miguel Petherson</span><p className="footer-caption">{en?"Software development portfolio · Pernambuco, Brazil":"Portfólio de desenvolvimento de software · Pernambuco, Brasil"}</p></div><Link prefetch={false} href={en?"/en/curriculo":"/curriculo"}>{en?"Resume":"Currículo"}</Link><a data-evento="linkedin_click" href="https://www.linkedin.com/in/pethersonzada/">LinkedIn ↗</a><a data-evento="github_click" href="https://github.com/pethersonzada">GitHub ↗</a></footer>;}
