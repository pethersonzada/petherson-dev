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
