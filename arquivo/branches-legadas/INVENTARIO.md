# Recuperação seletiva de branches legadas

Branch de origem: `main`. Objetivo: preservar somente materiais aproveitáveis sem ativar código legado nem alterar o site publicado.

## Arquivos efetivamente recuperados

| Origem | Arquivo preservado |
|---|---|
| docs/case-evidence-maintenance | arquivo/branches-legadas/docs/case-evidence-maintenance.md |
| docs/resume-review-qa | arquivo/branches-legadas/docs/resume-review-qa.md |
| lighthouse-first-render-diagnostics | arquivo/branches-legadas/docs/lighthouse-first-render-diagnostics.md |
| lighthouse-runner-stability | arquivo/branches-legadas/docs/lighthouse-navigation-telemetry.md |
| lighthouse-bevans-lcp-probe | arquivo/branches-legadas/docs/bevans-lcp-investigation.md |
| lighthouse-first-render-diagnostics | arquivo/branches-legadas/scripts/diagnose-lighthouse-first-render.mjs |
| lighthouse-bevans-lcp-probe | arquivo/branches-legadas/scripts/compare-bevans-lcp.mjs |
| lighthouse-runner-stability | arquivo/branches-legadas/scripts/lighthouse-runner-policy.test.mjs |

## Pendências antes de excluir branches

- Revisar diferenças específicas dos README nas branches `docs/bilingual-release-check` e `docs/local-preview`; não substituir o README atual por versões antigas.
- Examinar alterações de `package.json` e `package-lock.json` em `revisao/atualizar-react`, `revisao/atualizar-dependencias-desenvolvimento` e nas branches Dependabot. Atualizar sobre a main atual, com testes, se ainda forem necessárias.
- Revisar componentes de `editorial-project-ux`, `editorial-projetos-cordel`, `projetos-ux-editorial`, `refinar-gravura-editorial` e `revisao-portfolio`, sem restaurar visuais anteriores da homepage.
- Verificar se outros scripts e testes Lighthouse ainda são úteis ou já existem na main.
- Confirmar que cada branch descartada não contém alterações exclusivas aproveitáveis. Comparações de ahead/behind e listas de arquivos não equivalem a auditoria integral de diffs.

## Política

Esta branch é um arquivo seletivo, não um backup integral de todas as branches. Não excluir em massa as branches pendentes de revisão com base apenas neste inventário. Não realizar merge automático desta branch na main: scripts preservados são referências históricas e podem depender de arquivos que não foram copiados.

## Revisão complementar de 29/12/2026

- `editorial-project-ux/docs/project-ux-editorial.md` e `docs/project-technology-inventory.md` já são idênticos aos arquivos da main. Não duplicados.
- `lighthouse-runner-stability/scripts/lighthouse-runner-policy.mjs` e `lighthouse-first-render-diagnostics/scripts/lighthouse-runner-probe.mjs` também são idênticos aos da main.
- Recuperados adicionalmente `arquivo/branches-legadas/scripts/audit-portfolio-layout.mjs` da `revisao-portfolio` e `arquivo/branches-legadas/docs/lighthouse-runner-stability.md`.
- `docs/bilingual-release-check` contém checklist de publicação bilíngue, verificação de downloads, canonical e hreflang; `docs/local-preview` acrescenta inspeção local por teclado e PT/EN. Os README completos são históricos, com domínio Vercel e catálogo antigo, portanto não substituem o README atual.
- `revisao/atualizar-react` e `revisao/atualizar-dependencias-desenvolvimento` contêm versões de React, tipos, Playwright e eslint-config-next já superadas na main.
- `dependabot/npm_and_yarn/next-16.5.3` propõe Next 16.5.3 enquanto main está em 16.4.6; requer atualização nova e testes, não cherry-pick cego.
- `dependabot/npm_and_yarn/development-4449b61565` propõe @playwright/test 1.66.1, @types/react 19.3.4 e eslint-config-next 16.5.3, acima da main; avaliar como atualização independente.
- Não há evidência suficiente para descartar todos os commits exclusivos das demais branches. Não declarar a exclusão em massa como segura até revisar esses diffs.

## Recuperação adicional de testes e diagnóstico

- `editorial-project-ux/tests/case-gallery-ux.spec.mjs`, `case-links.spec.mjs`, `project-technology-search.spec.mjs` e `system-simulation.spec.mjs` preservados sob `arquivo/branches-legadas/editorial-project-ux/tests/` como variantes históricas; não substituir testes atuais sem revisão.
- `refinar-gravura-editorial/scripts/compare-portfolio-layout.mjs` preservado sob `arquivo/branches-legadas/refinar-gravura-editorial/scripts/` como referência de comparação visual.
- `scripts/observe-lighthouse.py`, `scripts/capture-bevans-lcp.mjs` e `scripts/capture-project-editorial.mjs` já são idênticos aos arquivos atuais na main.
- Ainda não foram avaliados integralmente os diffs de componentes, CSS e workflows das branches antigas altamente divergentes. Esta branch preserva material selecionado, mas não representa garantia de recuperação completa.

## Diagnósticos e testes adicionais

- `diagnostico-lighthouse-io-60/scripts/lighthouse-io-readiness.mjs` e `lighthouse-io-readiness.test.mjs`: scripts ausentes da main, arquivados como referência; não ativados em CI.
- `revisao/estudos-tecnicos-2026/tests/approved-interactions.spec.mjs`: versão histórica divergente dos testes atuais, arquivada para comparação.
- `experiencia-movimento/tests/motion-experience.spec.mjs`: versão histórica divergente dos testes atuais, arquivada para comparação.
- `docs/recuperacao-qualidade.md`, `docs/simplificacao-home.md`, `docs/restauracao-estrutural.md`, `scripts/verify-lighthouse.mjs` e `scripts/verify-anchor-navigation.mjs` são idênticos à main nas branches inspecionadas.
- Branches legadas com dezenas de commits próprios continuam exigindo inspeção de diferenças em componentes, CSS e workflows antes de recomendar exclusão irrestrita. Não aplicar merges dessas versões antigas sobre a homepage atual.

## Auditoria complementar de componentes React

- `editorial-project-ux/src/app/components/CaseProductPreview.jsx`: variante histórica de prévia, imagens responsivas e botão de ampliação. Preservada isoladamente, sem substituir componente atual.
- `editorial-projetos-cordel/src/app/components/LazyEngineering.jsx`: variante de carregamento sob demanda e tratamento de falha, preservada isoladamente.
- `editorial-projetos-cordel/src/app/components/GalleryDialog.jsx`: variante histórica do diálogo de galeria com navegação por toque, preservada isoladamente.
- `DeferredGalleryImage.jsx`, `EngineeringLab.jsx`, `SystemBoard.jsx` e `CaseNavigation.jsx` conferidos como idênticos à main nas branches consultadas.
- `revisao-portfolio/src/app/components/RoadArtwork.jsx` diverge substancialmente do componente atual e representa arte antiga da homepage. Não recuperado por decisão de preservar o layout aprovado.
- Pendem inspeção dos demais componentes, estilos CSS e workflows. A classificação de recuperação é seletiva e não implica autorização técnica para exclusão irreversível de todo o histórico.

## Nova verificação do acesso e dos componentes

- A conexão GitHub foi restabelecida e a listagem confirmou 38 branches atuais: main, 36 branches legadas e esta branch de recuperação.
- `editorial-project-ux/src/app/components/CasePage.jsx` e `editorial-projetos-cordel/src/app/components/Catalogo.jsx` foram preservados como variantes editoriais para referência, sem alterar os componentes ativos.
- `indice-vivo-impeccable/src/app/components/AnchorNavigation.jsx` e `ajustes-proporcao-sobre-contato/src/app/components/HomeWorkSequence.jsx` já correspondem à main.
- `refinamento-editorial/src/app/components/PortfolioHome.jsx` e `revisao-portfolio/src/app/editorial.css` divergem da main, mas pertencem à homepage antiga; não restaurar sobre o visual aprovado.
- Esta auditoria permanece seletiva: diferenças entre arquivos não provam melhorias, e nenhuma branch foi excluída.

## Verificação de branches de lançamento e componentes legados

- `feat/portfolio-launch/docs/lancamento.md` e `tests/transporte.spec.mjs` preservados como referências históricas.
- `simplificar-home-recrutamento/src/app/components/ProjectStampMotion.jsx` preservado como experimento visual não incorporado à homepage.
- `feat/portfolio-finalization/docs/auditoria-final.md`, `dependabot/github_actions/actions/upload-artifact-7/DESIGN.md` e `lighthouse-bevans-visual-check/src/app/components/bevansPreviewImages.mjs` já são idênticos à main.
- A auditoria ainda não abrangeu todos os diffs de commits exclusivos. A recuperação é seletiva e a exclusão das branches remanescentes pode perder variantes não preservadas.
