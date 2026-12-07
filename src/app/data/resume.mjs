const siteUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://petherson.dev").origin;
// Shared source for web and generated PDF. Preserve the published career facts.
export const resumes = {
  "pt": {
    "lang": "pt-BR",
    "name": "Miguel Petherson Silva",
    "subtitle": "Dev Full Stack Júnior | Estágio ou vaga júnior",
    "location": "Bezerros, PE",
    "contact": [
      {
        "href": "mailto:pethersonzada@gmail.com",
        "label": "pethersonzada@gmail.com"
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
            "body": "Estudante de ADS na UNINASSAU Caruaru, buscando estágio ou vaga júnior. Desenvolvo aplicações web e mobile com Java, Spring Boot, React Native e Next.js."
          }
        ]
      },
      {
        "title": "Projetos",
        "items": [
          {
            "title": "BeVans | Transporte universitário",
            "body": "Criei o BeVans e desenvolvi a base técnica: app Android em React Native, API Spring Boot, PostgreSQL, Firebase e painel Next.js."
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
            "body": "JavaScript, TypeScript, React, Next.js, React Native, Expo, Java, Spring Boot, Python, FastAPI, SQL, PostgreSQL, SQLite, Git e Docker Compose."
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
            "body": "Desde 2026. Conferência de notas fiscais, acompanhamento de chamados e organização de documentos de recebimento de mercadorias."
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
        "href": "mailto:pethersonzada@gmail.com",
        "label": "pethersonzada@gmail.com"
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
            "body": "Systems Analysis and Development student seeking an internship or junior full-stack role. Java, Spring Boot, React Native and Next.js."
          }
        ]
      },
      {
        "title": "Projects",
        "items": [
          {
            "title": "BeVans | University transportation",
            "body": "Created BeVans and built its technical foundation: React Native Android app, Spring Boot API, PostgreSQL, Firebase and Next.js dashboard."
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
            "body": "JavaScript, TypeScript, React, Next.js, React Native, Expo, Java, Spring Boot, Python, FastAPI, SQL, PostgreSQL, SQLite, Git and Docker Compose."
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
            "body": "Since 2026. Invoice verification, ticket follow-up and receiving documentation."
          }
        ]
      }
    ],
    "filename": "Miguel-Petherson-Resume.pdf"
  }
};
