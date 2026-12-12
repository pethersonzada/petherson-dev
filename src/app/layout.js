import { Fraunces, Inter } from "next/font/google";
import Medicao from "./components/Medicao";
import MotionExperience from "./components/MotionExperience";
import { cases } from "./data/cases";
import { englishCases } from "./data/english";
import { Header, Contact, Footer } from "./components/LanguageChrome";
import "./tokens.css";
import "./globals.css";
import "./typography.css";
import "./polish.css";
import "./resume-print.css";
import "./case-print.css";
import "./executive.css";
import "./content-refinement.css";
import "./rota.css";
import "./editorial.css";
import "./road-layout.css";
import "./motion.css";
import "./experience.css";

import { origin } from "./data/site";
const homeInter = Inter({subsets:["latin"],weight:["400","700"],variable:"--home-inter",display:"optional",preload:false});
const fraunces = Fraunces({subsets:["latin"],weight:"800",variable:"--font-rota",display:"optional",preload:true});

export const metadata = {
  verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim() || process.env.GOOGLE_SITE_VERIFICATION?.trim() || undefined },
  metadataBase: new URL(origin),
  title: { default: "Miguel Petherson | Desenvolvedor Full Stack Júnior", template: "%s | Miguel Petherson" },
  description: "Portfólio de desenvolvimento fullstack com projetos Java, Spring Boot, React, Next.js, React Native e Python. Estudos de caso, currículo e contato profissional.",
  applicationName: "Portfólio Miguel Petherson",
};
export default function Layout({ children }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning className={`${fraunces.variable} ${homeInter.variable}`}>
      <body>
        <script dangerouslySetInnerHTML={{__html:`try{if(/(?:Chrome|Chromium)\\/\\d+/.test(navigator.userAgent)&&!/(?:iPhone|iPad|iPod|CriOS|FxiOS)/.test(navigator.userAgent)&&CSS.supports("content-visibility","auto"))document.documentElement.dataset.deferPaint="true";var p=location.pathname.slice(${JSON.stringify(process.env.NEXT_PUBLIC_BASE_PATH || "")}.length).replace(/\\/$/,"")||"/";document.documentElement.lang=p==="/en"||p.startsWith("/en/")?"en":"pt-BR";var t=localStorage.getItem("portfolio:theme");document.documentElement.dataset.theme=t==="light"||t==="dark"?t:(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light")}catch{}`}}/>
        <script dangerouslySetInnerHTML={{__html:`(()=>{const actions=new Set(["contact_click","email_click","linkedin_click","github_click","resume_download","demo_click","service_interest"]);const projects=new Set(["bevans","helpdesk-ti","marketplace-de-servicos","devproof","rm-control","face-recognition"]);document.addEventListener("click",event=>{const link=event.target.closest?.("a[data-evento]");if(!link||!actions.has(link.dataset.evento))return;let path=location.pathname.slice(${JSON.stringify(process.env.NEXT_PUBLIC_BASE_PATH || "")}.length).replace(/\\/$/,"");if(path.startsWith("/en/"))path=path.slice(3);const slug=path.startsWith("/projetos/")?path.slice(10):"";window.dispatchEvent(new CustomEvent("portfolio:evento",{detail:{nome:link.dataset.evento,propriedades:projects.has(slug)?{projeto:slug}:{}}}));});})()`}}/>
        <Header projects={cases.map(({slug,name,stack})=>({slug,name,stack}))} englishProjects={englishCases.map(({slug,name,stack})=>({slug,name,stack}))}/>
        <main className="wrap" id="conteudo" tabIndex={-1}>
          {children}
          <Contact/>
        </main>
        <Footer/>
        <MotionExperience/>
        <Medicao slugs={cases.map(p => p.slug)} />
      </body>
    </html>
  );
}
