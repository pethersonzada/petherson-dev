# Portfólio Miguel Petherson
Portfólio bilíngue para estágio e vagas full stack júnior. [Produção](https://petherson.dev) · [English](https://petherson.dev/en).

## Executar
Node.js 24 e npm.
```bash
npm ci
npm run dev
npx playwright install --with-deps chromium firefox webkit
npm run lint
npm run build
npm test
```
O prebuild gera os currículos PT/EN em public/ a partir de src/app/data/resume.mjs. Chromium renderiza o componente React compartilhado; o fallback Node preserva os dados quando o navegador não está disponível. O CI exige Chromium e verifica integridade, MIME e download. Não é necessário versionar PDFs. Uma foto opcional em public/profile.jpg aparece na Home após novo build.

## Arquitetura
Next.js App Router, React, CSS, next/font e imagens otimizadas. Home e cases compartilhados entre PT/EN; detalhes avançados em details, links por âncora, galeria e playground sob demanda. Rotas /, /projetos, /projetos/:slug, /curriculo e equivalentes /en. JSON-LD, canonical, hreflang, sitemap e robots. Playground offline com dados sintéticos e host example.invalid.

## Seis estudos de caso / Six case studies

Destaques da home / Home highlights: BeVans, DevProof, Marketplace. A branch `revisao-portfolio` executa validações sem deploy automático. / The review branch runs checks without automatic deployment.

- BeVans: [PT](https://petherson.dev/projetos/bevans) · [EN](https://petherson.dev/en/projetos/bevans) · [Android](https://github.com/pethersonzada/bevans-frontend) · [API](https://github.com/pethersonzada/bevans-backend) · [Web](https://github.com/pethersonzada/bevans-webapp) · [CI](https://github.com/pethersonzada/bevans-backend/actions/runs/46163405092). Cadastro público fechado; GPS em campo pendente. / Public registration closed; GPS field testing pending.
- DevProof: [PT](https://petherson.dev/projetos/devproof) · [EN](https://petherson.dev/en/projetos/devproof) · [código/source](https://github.com/pethersonzada/devproof) · [CI](https://github.com/pethersonzada/devproof/actions/runs/45881233576).
- Marketplace de Serviços: [PT](https://petherson.dev/projetos/marketplace-de-servicos) · [EN](https://petherson.dev/en/projetos/marketplace-de-servicos) · [código/source](https://github.com/pethersonzada/marketplace-services/tree/324dc41c692e5886f8dddce7f0a554d738ff64a0) · [CI](https://github.com/pethersonzada/marketplace-services/actions/runs/46257695260). Demo sem pagamentos reais. / Demo without real payments.
- HelpDesk TI: [PT](https://petherson.dev/projetos/helpdesk-ti) · [EN](https://petherson.dev/en/projetos/helpdesk-ti) · [código/source](https://github.com/pethersonzada/helpdesk-ti). Docker Compose local.
- RM Control: [PT](https://petherson.dev/projetos/rm-control) · [EN](https://petherson.dev/en/projetos/rm-control) · [frontend](https://github.com/pethersonzada/rm-control-frontend) · [backend](https://github.com/pethersonzada/rm-control-backend). Dados sintéticos. / Synthetic data.
- Face Recognition: [PT](https://petherson.dev/projetos/face-recognition) · [EN](https://petherson.dev/en/projetos/face-recognition) · [frontend](https://github.com/pethersonzada/face-recognition-frontend) · [API](https://github.com/pethersonzada/face-recognition-backend) · [desktop](https://github.com/pethersonzada/face-recognition-desktop) · [integração/integration](https://github.com/pethersonzada/face-recognition-desktop/actions/runs/46262116872) · [Windows x64](https://github.com/pethersonzada/face-recognition-desktop/actions/runs/46262116851). Biometria local; sem homologação de campo. / Local biometrics; no field acceptance.

Catálogo secundário / Other projects: OCI Instance Hunter e outros experimentos existentes.

## Qualidade e publicação
GitHub Actions: lint, geração de PDFs, build, Playwright Chromium/Firefox/WebKit, Lighthouse (18 rotas, três medições por rota, mediana de Performance ≥ 95 e mínimo individual ≥ 85; Accessibility, Best Practices e SEO ≥ 95 e CLS zero em cada medição; throttling e cache frio preservados; todos os resultados individuais registrados no artifact), CodeQL, monitor HTTP. Dependabot semanal. GitHub Pages publica a main com exportação estática (GITHUB_PAGES=true npm run build). O monitor HTTP verifica o domínio oficial e os PDFs após o deploy, além da rotina periódica. Consulte Actions para resultados reais; auditoria automatizada não substitui teste físico com leitor de tela.

## Integrações opcionais
- NEXT_PUBLIC_UMAMI_WEBSITE_ID: UUID Umami; transporte externo exige configuração e consentimento.
- NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION: valor da tag de verificação, com fallback GOOGLE_SITE_VERIFICATION.
Sem essas variáveis o site continua funcionando. Configure as variáveis públicas no ambiente de build do GitHub Actions e publique novamente.

## Checklist de publicação / Release checklist

- Verificar navegação e links equivalentes em `/` e `/en`, incluindo os cases. / Check navigation and equivalent links in both languages.
- Conferir o download dos currículos PT e EN. / Check both résumé downloads.
- Executar lint, build e testes antes da publicação. / Run lint, build and tests before release.
- Após o deploy, conferir canonical, hreflang e links externos no domínio publicado. / Check canonical, hreflang and external links after deployment.

### Revisão local / Local review

Com `npm run dev` em execução, abra `http://localhost:3000` e `http://localhost:3000/en` (ou a porta informada pelo terminal). Verifique a navegação por teclado, os links de contato e os cases em ambas as línguas. / With the development server running, check keyboard navigation, contact links and case studies in both languages.
