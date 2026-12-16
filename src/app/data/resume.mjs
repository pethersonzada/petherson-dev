import { SITE_URL as siteUrl } from "./siteOrigin.mjs";
import { CONTACT_EMAIL } from "./contact.mjs";
// Shared source for web and generated PDF. Preserve the published career facts.
export const resumes = {
  "pt": {
    "lang": "pt-BR",
    "name": "Miguel Petherson Silva",
    "subtitle": "Dev Full Stack Júnior | Estágio ou vaga júnior",
    "location": "Bezerros, PE",
    "contact": [
      {
        "href": "mailto:" + CONTACT_EMAIL,
        "label": CONTACT_EMAIL
      },
      {
        "href": siteUrl,
        "label": new URL(siteUrl).hostname
      },
      {
        "href": "https://github.com/pethersonzada",
        "label": "github.com/pethersonzada"
      },
      {
        "href": "https://www.linkedin.com/in/pethersonzada/",
        "label": "LinkedIn"
      }
    ],
    "sections": [
      {
        "title": "Perfil",
        "items": [
          {
            "title": null,
            "body": "Estudante de ADS na UNINASSAU Caruaru, buscando estágio ou vaga júnior. Desenvolvo aplicações web e mobile, APIs e automações de infraestrutura Linux."
          }
        ]
      },
      {
        "title": "Projetos",
        "items": [
          {
            "title": "BeVans | Transporte universitário",
            "body": "App React Native, API Spring Boot, PostgreSQL, Firebase e Web Next.js. MCP administrativo em Oracle Cloud; ensaio de restauração PostgreSQL registrado com sucesso."
          },
          {
            "title": "Face Recognition | Web e desktop",
            "body": "Next.js na Vercel, FastAPI no Render, PostgreSQL e desktop Python/SQLite offline. Integração ponta a ponta aprovada com dados fictícios; pacote Windows x64 e biometria local."
          },
          {
            "title": "HelpDesk TI | Arquitetura de software",
            "body": "Configurei o gateway e os bancos SQLite por serviço. Adaptei chamadas HTTP entre serviços FastAPI e escrevi testes de integração e autorização, incluindo indisponibilidade do inventário."
          },
          {
            "title": "Marketplace de Serviços | Full stack acadêmico",
            "body": "Evoluí o projeto para Next.js, Prisma e PostgreSQL: pedidos, orçamentos e reservas sem sobreposição de horários no banco. Testes de integração e navegação aprovados; sem pagamentos reais."
          }
        ]
      },
      {
        "title": "Competências",
        "items": [
          {
            "title": null,
            "body": "Uso frequente: TypeScript, JavaScript, React, Next.js, React Native (Expo), Java, Spring Boot, PostgreSQL, Git, GitHub Actions, Docker. Aplicado em projetos: Python (OpenCV, MediaPipe, Pandas), Firebase, Supabase, Mapbox, Oracle Cloud, Linux, systemd, OAuth 2.0, MCP."
          }
        ]
      },
      {
        "title": "Formação",
        "items": [
          {
            "title": "Análise e Desenvolvimento de Sistemas | UNINASSAU Caruaru",
            "body": "Graduação em andamento, iniciada em 2025."
          },
          {
            "title": "Técnico em Redes de Computadores | ETE Maria José Vasconcelos",
            "body": "Ensino médio técnico, 2022 a 2024."
          }
        ]
      },
      {
        "title": "Experiência",
        "items": [
          {
            "title": "Jovem Aprendiz, setor RM | Novo Atacarejo",
            "body": "Desde 2026: conferência de notas fiscais, chamados e documentos de recebimento. Cobertura em TI por 30 dias (09/09/2026 a 09/10/2026), Bezerros: suporte presencial na frente de loja, manutenção de equipamentos, leitores de código de barras e rede local."
          }
        ]
      }
    ],
    "filename": "Miguel-Petherson-Curriculo.pdf"
  },
  "en": {
    "lang": "en",
    "name": "Miguel Petherson Silva",
    "subtitle": "Junior full-stack developer | Internship or junior role",
    "location": "Bezerros, PE, Brazil",
    "contact": [
      {
        "href": "mailto:" + CONTACT_EMAIL,
        "label": CONTACT_EMAIL
      },
      {
        "href": siteUrl + "/en",
        "label": new URL(siteUrl).hostname + "/en"
      },
      {
        "href": "https://github.com/pethersonzada",
        "label": "GitHub"
      },
      {
        "href": "https://www.linkedin.com/in/pethersonzada/",
        "label": "LinkedIn"
      }
    ],
    "sections": [
      {
        "title": "Profile",
        "items": [
          {
            "title": null,
            "body": "Systems Analysis and Development student seeking an internship or junior full-stack role. Web and mobile applications, APIs and Linux infrastructure automation."
          }
        ]
      },
      {
        "title": "Projects",
        "items": [
          {
            "title": "BeVans | University transportation",
            "body": "React Native app, Spring Boot API, PostgreSQL, Firebase and Next.js web. Administrative MCP on Oracle Cloud; successful PostgreSQL restore rehearsal recorded."
          },
          {
            "title": "Face Recognition | Web and desktop",
            "body": "Next.js on Vercel, FastAPI on Render, PostgreSQL and offline Python/SQLite desktop. End-to-end integration passed with fictional data; Windows x64 package and local biometrics."
          },
          {
            "title": "HelpDesk TI | Software architecture",
            "body": "Configured the gateway and per-service SQLite databases. Adapted HTTP calls between FastAPI services and wrote integration and authorization tests, including inventory outages."
          },
          {
            "title": "Service Marketplace | Academic full-stack project",
            "body": "Evolved the project into Next.js, Prisma and PostgreSQL: requests, quotes and bookings with database-enforced scheduling conflicts prevented. Integration and browser tests passed; no real payments."
          }
        ]
      },
      {
        "title": "Skills",
        "items": [
          {
            "title": null,
            "body": "Frequent use: TypeScript, JavaScript, React, Next.js, React Native (Expo), Java, Spring Boot, PostgreSQL, Git, GitHub Actions, Docker. Applied in projects: Python (OpenCV, MediaPipe, Pandas), Firebase, Supabase, Mapbox, Oracle Cloud."
          }
        ]
      },
      {
        "title": "Education",
        "items": [
          {
            "title": "Systems Analysis and Development | UNINASSAU Caruaru",
            "body": "Degree in progress since 2025."
          },
          {
            "title": "Computer Networks technician | ETE Maria José Vasconcelos",
            "body": "Technical high school, 2022 to 2024."
          }
        ]
      },
      {
        "title": "Experience",
        "items": [
          {
            "title": "Apprentice, receiving department | Novo Atacarejo",
            "body": "Since 2026: invoice verification, tickets and receiving documentation. 30-day IT coverage (Sep 9 to Oct 9, 2026), Bezerros: on-site checkout support, equipment maintenance, barcode readers and local network."
          }
        ]
      }
    ],
    "filename": "Miguel-Petherson-Resume.pdf"
  }
};
