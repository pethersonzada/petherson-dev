# Miguel Petherson | Portfólio

[Site em produção](https://petherson.dev) · [English version](#english)

Estudante de Análise e Desenvolvimento de Sistemas na UNINASSAU Caruaru, técnico em Redes de Computadores e desenvolvedor de aplicações web e mobile. Busco estágio ou vaga full stack júnior. O portfólio apresenta o que desenvolvi, como os produtos funcionam e os limites de cada projeto.

![Captura da home do portfólio](docs/portfolio-home.png)

## Projetos em destaque

- [BeVans](https://petherson.dev/projetos/bevans): transporte universitário, confirmação de presença e acompanhamento de viagens. React Native, Java, Spring Boot, PostgreSQL e Next.js. Piloto em validação.
- [DevProof](https://petherson.dev/projetos/devproof): evidências de repositórios públicos do GitHub e currículo editável. Next.js e TypeScript. MVP demonstrável.
- [RM Control](https://petherson.dev/projetos/rm-control): painel de ocorrências, chamados e importação de planilhas. React, FastAPI e PostgreSQL. Demonstração com dados de teste.

O [catálogo completo](https://petherson.dev/projetos) inclui também Marketplace de Serviços, HelpDesk TI e Face Recognition, além dos projetos complementares.

## Tecnologias e execução

O portfólio utiliza Next.js App Router, React, CSS e Playwright. Possui versões PT/EN, temas claro e escuro, currículo PDF e estudos de caso com capturas reais. Node.js 24 e npm:

```bash
npm ci
npm run dev
```

Acesse http://localhost:3000 ou http://localhost:3000/en.

```bash
npx playwright install --with-deps chromium
npm run lint
npm run build
npm test
```

O build gera imagens e currículos a partir dos dados versionados. A main é publicada pelo GitHub Pages por exportação estática. Branches de revisão são avaliadas separadamente; consulte Actions para o estado real dos checks. A suíte legada está em revisão ([#57](https://github.com/pethersonzada/petherson-dev/issues/57)).

A configuração opcional NEXT_PUBLIC_UMAMI_WEBSITE_ID habilita medição apenas no domínio canônico e após consentimento. NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION é opcional. Não há licença explícita identificada neste repositório; nenhuma licença foi acrescentada nesta revisão.

## English

[Live portfolio](https://petherson.dev/en)

I am a Systems Analysis and Development student at UNINASSAU Caruaru, a Computer Networks technician and a web and mobile developer seeking an internship or junior full-stack role. The portfolio presents my contributions, product workflows and current project limitations.

### Featured projects

- [BeVans](https://petherson.dev/en/projetos/bevans): university transportation, attendance and trip tracking. React Native, Java, Spring Boot, PostgreSQL and Next.js. Pilot in validation.
- [DevProof](https://petherson.dev/en/projetos/devproof): GitHub repository evidence and an editable resume. Next.js and TypeScript. Demonstrable MVP.
- [RM Control](https://petherson.dev/en/projetos/rm-control): incident management, tickets and spreadsheet imports. React, FastAPI and PostgreSQL. Test-data demo.

The [complete catalog](https://petherson.dev/en/projetos) also contains Service Marketplace, HelpDesk TI, Face Recognition and additional projects.

### Development and deployment

Next.js App Router, React, CSS and Playwright. Portuguese and English, light and dark themes, downloadable resumes and actual product screenshots. Use Node.js 24 and npm; run the commands in the Portuguese section above. GitHub Pages publishes the main branch as a static export; review branches are not production releases. Optional Umami measurement requires configuration and opt-in consent on the canonical domain. No explicit license has been identified or added.
