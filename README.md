# Portfólio de Miguel Petherson

Portfólio pessoal de Miguel Petherson, estudante de Análise e Desenvolvimento de Sistemas, com foco em desenvolvimento full stack, aplicações web e mobile, APIs e automação. A página inicial apresenta o perfil, o BeVans em destaque, serviços e projetos selecionados. O catálogo reúne os repositórios e cada case documenta decisões, telas reais e limitações.

**Site:** https://petherson-dev.vercel.app · **GitHub:** https://github.com/pethersonzada

## Recursos

- Temas automático, claro e escuro, persistidos localmente; animações respeitam preferência por movimento reduzido.
- Trajetória acadêmica e profissional; currículo web em /curriculo com impressão ou salvamento em PDF.
- Demonstração guiada com capturas reais do BeVans e seção de evidências técnicas.
- Currículo HTML e PDFs em português e inglês gerados da mesma fonte em cada build, sem upload manual.

## Executar

Use Node.js 24 e npm. Na raiz do repositório:

```sh
npm ci
npm run dev
```

Abra http://localhost:3000. Para testar a versão de produção:

```sh
npm run lint
npx playwright install --with-deps chromium
npm run build
npm test
npm start
```

Os testes sobem o build em 127.0.0.1:3190. A porta precisa estar livre. Para usar um Chromium já instalado, defina a variável opcional `CHROMIUM_PATH` com o caminho do executável. A aplicação dispensa variáveis de ambiente, banco e credenciais.

## Estrutura

- `src/app/page.js` apresenta projetos, serviços e formação.
- `src/app/projetos/page.js` reúne cases e catálogo secundário com filtro.
- `src/app/projetos/[slug]/page.js` gera páginas estáticas e metadados a partir de `data/cases.js`.
- `src/app/data/projetos.js` contém o catálogo secundário. `data/site.js` centraliza o domínio canônico e os metadados sociais.
- `src/app/components/` reúne cards, galeria, filtro e cópia de e-mail. Filtro e contato usam estado no navegador. Medicao observa navegação e ativações para emitir sinais locais.
- `public/cases/` contém capturas WebP. A galeria abre o arquivo em resolução maior. As origens estão na [auditoria](docs/auditoria.md).
- `tests/` e `.github/workflows/portfolio.yml` verificam navegação, acessibilidade, contato, responsividade e indexação.

## Atualizar conteúdo

Inclua nome, slug exclusivo, contexto, status, stack, contribuição, fontes, limitações e capturas no registro do case. Use imagens autorizadas e revise as telas para excluir dados pessoais. Adicione dimensões e descrição quando adotar um novo formato de imagem. A rota e o sitemap são gerados a partir do registro. Revise a seleção de destaque na home ao ampliar a coleção. Para um projeto secundário, acrescente uma entrada em `data/projetos.js`.

O projeto mantém JavaScript e o App Router do Next.js. A organização por registros evita duplicação de páginas. Uma migração de linguagem acrescentaria custo sem resolver o problema de navegação. Inter e Manrope são carregadas por next/font, com otimização e hospedagem dos arquivos de fonte pelo próprio Next.js. O navegador não precisa acessar o Google Fonts.

## Revisão e deploy

As alterações são publicadas na main, com GitHub Actions e deploy automático da Vercel. Confira ambos os resultados. Para desfazer uma alteração, reverta o commit e valide o novo build. A mudança é estática e dispensa migração de dados.

[Produção](https://petherson-dev.vercel.app) · [Backlog](https://github.com/pethersonzada/petherson-dev/issues) · [Auditoria e evidências](docs/auditoria.md)

## Medição e privacidade

Sem configuração, o evento DOM `portfolio:evento` existe apenas na aba. O adaptador opcional do Umami exige Website ID configurado, domínio oficial e aceite do visitante. O campo `nome` descreve uma ação. `propriedades.projeto` é opcional e só aceita slugs conhecidos. O sinal de cópia ocorre após sucesso da API de clipboard. A navegação entre páginas conta uma visualização por entrada, inclusive ao voltar a um case.

| Sinal | Disparo |
| --- | --- |
| project_view / case_study_view | Entrada no catálogo / entrada no case |
| contact_click / service_interest | Acesso à seção de contato pela navegação ou hero / pela seção de serviços |
| email_click / email_copy | Abertura do cliente de e-mail / cópia concluída |
| linkedin_click / github_click / demo_click | Abertura do canal ou destino correspondente |
| resume_download | Download de um PDF gerado pelo build |

Para conferir na prévia, registre um listener para `portfolio:evento` no console e navegue por links internos. O teste Playwright instala o listener antes de carregar a página. Os sinais desaparecem ao encerrar a aba. Ativar um destino exige autorização do titular e consentimento do visitante. No plano Hobby, o Vercel Web Analytics oferece visualizações; eventos personalizados dependem de plano compatível. [Limites oficiais](https://vercel.com/docs/analytics/limits-and-pricing)

Após aprovação de um provedor, acompanhe visitantes e origem no painel agregado. Compare entradas por slug. Para taxas por visita, use sessões com abertura de case, interação em CTA, download ou ação de contato divididas pelas sessões elegíveis no mesmo intervalo. Se houver apenas totais de eventos, reporte **interações por visita**, que pode exceder 100%. Deduplicar pessoas ou somar vários cliques como leads distorce o resultado. Registre conversas, entrevistas e propostas à parte.

## Currículo, SEO e manutenção

O conteúdo publicado do currículo está em `src/app/data/resume.mjs`. `npm run build` executa `prebuild`, que chama `scripts/generate-resume-pdf.mjs` e gera os dois PDFs A4, com texto selecionável, em public/. O Chromium renderiza o mesmo componente React usado na página HTML, com CSS de impressão compartilhado. O CI exige Chromium; em ambientes de build sem bibliotecas de navegador, a alternativa portátil em Node gera um PDF de texto a partir dos mesmos dados. Cada arquivo é validado como PDF de uma página, gravado atomicamente e tem SHA-256 registrado no log. Os binários são ignorados pelo Git. Não há upload nem commit automático de arquivos. Use `npm run generate:resume` para gerar localmente. O build da Vercel usa `npm run build` explicitamente. Os testes verificam MIME, integridade dos bytes, downloads em desktop e mobile e o evento local.

### Integrações opcionais

Em Vercel > Settings > Environment Variables (Production), configure:
- `NEXT_PUBLIC_UMAMI_WEBSITE_ID`: UUID do site Umami, após autorizar coleta. O consentimento do visitante continua obrigatório; sem ID, o transporte permanece desativado.
- `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`: somente o valor content da tag HTML de verificação. `GOOGLE_SITE_VERIFICATION` continua aceito por compatibilidade.

Ambas podem ficar vazias; não são requisitos de instalação, build ou publicação. Após definir os valores, faça novo deploy. A ativação real dos serviços externos, os relatórios de conversão, a verificação de propriedade e o teste físico TalkBack/VoiceOver ficam como tarefas operacionais separadas, não como bloqueio de código.

No [Search Console](https://search.google.com/search-console/), adicione a propriedade por **prefixo de URL** `https://petherson-dev.vercel.app/`. Escolha a verificação por tag HTML. Configure **somente o valor content** como `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` no projeto Vercel, ambiente Production, e faça um novo build após aprovação. Confira a meta tag no HTML e clique em Verificar. Em Sitemaps, envie `sitemap.xml`; em Inspeção de URL, verifique as 12 URLs do sitemap, teste a URL publicada e solicite indexação se apropriado. A confirmação de propriedade e a indexação são independentes. [Guia de verificação](https://support.google.com/webmasters/answer/9008080)

Em cada revisão de dependências rode `npm audit`, confira cadeias afetadas e repita o CI. A política em `next.config.mjs` bloqueia enquadramento, objetos embutidos e base externa. Não estabelece uma allowlist de scripts. Reavalie se incluir scripts externos ou formulários. A aplicação não requer segredos de runtime.

[Auditoria final, roteiro assistivo e limitações](docs/auditoria-final.md) · [Textos e plano de divulgação](docs/divulgacao.md)

[Estado de lançamento, escolha do provedor e passos de ativação](docs/lancamento.md)

## Qualidade contínua e documentação técnica

- Ctrl/Cmd+K abre a navegação rápida; projetos podem ser compartilhados pela URL canônica.
- As páginas de casos compartilham um componente, incluem JSON-LD e uma referência de infraestrutura e APIs com links para fontes versionadas. Exemplos são somente leitura, não chamam serviços externos. O Marketplace não possui API de pagamento comprovada. A configuração efetiva da VM do BeVans não foi inspecionada.
- Instale os três navegadores: `npx playwright install --with-deps chromium firefox webkit`. `npm test` executa a suíte em todos; `PLAYWRIGHT_BROWSER=chromium npm test` restringe uma execução local. Clipboard nativo no Chromium, API simulada em Firefox/WebKit devido a diferenças nas permissões de automação.
- Lighthouse CI usa duas medições de três páginas, com meta de performance 95 (aviso) e limites obrigatórios de acessibilidade e SEO 95, boas práticas 90. Consulte os relatórios do workflow; não são métricas de usuários reais.
- CodeQL analisa JavaScript/TypeScript e publica resultados na aba Security; Dependabot verifica dependências npm e Actions semanalmente e pode abrir PRs automáticos de atualização, sujeitos à revisão.
- A disponibilidade é verificada a cada seis horas por HTTP e assinatura dos PDFs. O workflow não comprova a saúde dos serviços externos dos projetos; os horários agendados pelo GitHub não têm garantia de pontualidade.

## Engenharia aprofundada
A navegação rápida importa o diálogo somente na primeira interação; os componentes de caso são separados do bundle global. Prefetch automático de links da home foi reduzido e a fonte de títulos não compete com a fonte de leitura no preload. A meta Lighthouse agora é 95 em performance em todas as medições (pior resultado, três por página); relatórios incluem as medições reais. O Playground funciona offline com dados sintéticos, cenários parciais e host example.invalid no cURL. Não equivale a testar a API real. ADRs retrospectivos documentam escolhas implementadas e alternativas analíticas. A impressão inclui todos os ADRs e contratos de referência, independente do estado dos controles.\n
Diagnóstico do primeiro ciclo de engenharia: primeira home com 80 de performance, LCP 2064 ms, TBT 807 ms; demais medições 95–97, 100 em acessibilidade/boas práticas/SEO. A meta obrigatória permaneceu ativa. Os testes localizaram o playground renderizado, mas o seletor exato de label falhou; foi substituído por seleção semântica de combobox. Imagens estáticas da home passam a usar getImageProps no servidor, com dimensões e srcset otimizados. A rota /en/projects/:slug redireciona para /en/projetos/:slug, preservando canonical.

O segundo ciclo manteve 100 nas categorias não relacionadas a performance e CLS zero. A home registrou 79/96/97, /en 97/97/97, BeVans 72/96/96; os resultados e o histórico estão na issue #34. A revisão seguinte separa o modal da galeria, evita hidratar as miniaturas, usa font-display optional no texto para não provocar troca tardia em conexões lentas, e adia layout/pintura de seções fora da viewport. Os testes Axe foram posicionados após as interações, mantendo as verificações, porque Firefox repetiu crashes após a instrumentação Axe. Não se altera o limite Lighthouse.

Sinais de clique locais passam a ser instalados antes da hidratação, em um listener delegado sem transporte externo. A integração opcional do Umami permanece condicionada à autorização e ao consentimento. O botão de copiar e-mail só fica habilitado quando o controlador React estiver pronto; links de contato continuam disponíveis imediatamente. O teste de regressão bloqueia bundles para validar esse comportamento. Última auditoria anterior: home 89/96/97, EN 96/96/96, BeVans 96/95/95, com 100 nas demais categorias e CLS 0. O gate 95 continua obrigatório.

### Compatibilidade de renderização e Marketplace
O adiamento de pintura por content-visibility é uma melhoria progressiva habilitada somente em Chromium compatível; outros motores conservam renderização normal e carregamento nativo das imagens. A auditoria de tema usa contexto novo e mantém as verificações Axe. Marketplace atualizado a partir do commit bfc143361c07931dbf7e0894f4d1af127d9679b4, com CI aprovado na execução 46211336181: checkout sem campos de cartão, dados demonstrativos compartilhados, centavos inteiros, cinco testes unitários, sem backend persistente.

### Refinamento executivo
A execução 46212623943 confirmou 159/159 testes (53 em cada motor), e CodeQL passou. Lighthouse anterior reprovou a Home em 69/96/96: o JSON mostra TBT de 2318,5 ms e uma tarefa longa de 1640 ms atribuída ao documento, não a um componente específico. O tema executivo elimina máscaras, fundos com grid, animações de entrada/scroll e sombras, simplifica superfícies e tags, e mantém os controles com foco visível, alvos mínimos, contraste e carregamento diferido por motor. O gate Lighthouse permanece 95 no pior de três resultados; nenhuma configuração de auditoria ou teste foi relaxada.
