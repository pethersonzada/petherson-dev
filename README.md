# Portfólio Miguel Petherson
Portfólio bilíngue para estágio e vagas full stack júnior. [Produção](https://petherson-dev.vercel.app) · [English](https://petherson-dev.vercel.app/en).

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

## Fontes dos cases
- BeVans: [backend](https://github.com/pethersonzada/bevans-backend), [Android](https://github.com/pethersonzada/bevans-frontend), [web](https://github.com/pethersonzada/bevans-webapp). [CI backend](https://github.com/pethersonzada/bevans-backend/actions/runs/46163405092). Cadastro público fechado; GPS em campo pendente.
- Marketplace: [código](https://github.com/pethersonzada/marketplace-services/tree/dd648ad7d006b54832604979b69a86b2b92442d8), [CI](https://github.com/pethersonzada/marketplace-services/actions/runs/46217209095). Modo database implementado; demonstração pública não comprova banco hospedado. Pagamentos reais fora do escopo.
- HelpDesk TI: [código e testes](https://github.com/pethersonzada/helpdesk-ti). Ambiente local Docker Compose.

## Qualidade e publicação
GitHub Actions: lint, geração de PDFs, build, Playwright Chromium/Firefox/WebKit, Lighthouse (mínimo 95 de performance em todas as medições), CodeQL, monitor HTTP. Dependabot semanal. Vercel publica a main com npm run build. Consulte Actions para resultados reais; auditoria automatizada não substitui teste físico com leitor de tela.

## Integrações opcionais
- NEXT_PUBLIC_UMAMI_WEBSITE_ID: UUID Umami; transporte externo exige configuração e consentimento.
- NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION: valor da tag de verificação, com fallback GOOGLE_SITE_VERIFICATION.
Sem essas variáveis o site continua funcionando. Configure na Vercel e publique novamente.

- DevProof: [código](https://github.com/pethersonzada/devproof) e [CI](https://github.com/pethersonzada/devproof/actions/runs/45881233576). MVP com evidências rastreáveis; sem cobrança ativa.
- RM Control: [frontend](https://github.com/pethersonzada/rm-control-frontend) e [backend](https://github.com/pethersonzada/rm-control-backend). Homologação exclusivamente com dados sintéticos.

- Face Capture: [código](https://github.com/pethersonzada/face-capture). Experimento local de visão computacional com embeddings e LBPH; sem benchmark ou implantação comprovada.
