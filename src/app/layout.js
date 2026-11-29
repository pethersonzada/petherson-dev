import { Inter, Manrope } from "next/font/google";
import Medicao from "./components/Medicao";
import { cases } from "./data/cases";
import { englishCases } from "./data/english";
import { Header, Contact, Footer } from "./components/LanguageChrome";
import "./globals.css";
import "./typography.css";
import "./polish.css";
import "./resume-print.css";
import "./case-print.css";

import { origin } from "./data/site";
const inter = Inter({ subsets: ["latin"], variable: "--font-body", display: "optional" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-display", display: "swap" });

export const metadata = {
  verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim() || process.env.GOOGLE_SITE_VERIFICATION?.trim() || undefined },
  metadataBase: new URL(origin),
  title: { default: "Miguel Petherson | Desenvolvedor Fullstack", template: "%s | Miguel Petherson" },
  description: "Portfólio de desenvolvimento fullstack com projetos Java, Spring Boot, React, Next.js, React Native e Python. Estudos de caso, currículo e contato profissional.",
  applicationName: "Portfólio Miguel Petherson",
};
export default function Layout({ children }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning className={`${inter.variable} ${manrope.variable}`}>
      <body>
        <script dangerouslySetInnerHTML={{__html:`try{document.documentElement.lang=location.pathname==="/en"||location.pathname.startsWith("/en/")?"en":"pt-BR";var t=localStorage.getItem("portfolio:theme");document.documentElement.dataset.theme=t==="light"||t==="dark"?t:(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light")}catch{}`}}/>
        <Header projects={cases.map(({slug,name,stack})=>({slug,name,stack}))} englishProjects={englishCases.map(({slug,name,stack})=>({slug,name,stack}))}/>
        <main className="wrap" id="conteudo" tabIndex={-1}>
          {children}
          <Contact/>
        </main>
        <Footer/>
        <Medicao slugs={cases.map(p => p.slug)} />
      </body>
    </html>
  );
}
