# Investigação direcionada do LCP BeVans

Baseline: main f7b0e25c; relatório oficial do PR 50, run 48207791366, artifact 16240815780.

O elemento LCP nas seis coletas PT/EN é a captura do painel do motorista, já eager, descoberta no HTML e com prioridade alta. O Chrome solicita o WebP de 560x1172 (28.136 bytes transferidos) para a área 222x465 CSS px, com DPR 1,75. O sizes 62vw informa 255 px; o tamanho real decorre do aspect ratio do palco. O diagnóstico uses-responsive-images estima 14.307 bytes excedentes. Cinco capturas abaixo da dobra também entram na coleta (cerca de 111 KB transferidos), embora lazy e prioridade baixa. A fonte Fraunces é descoberta no HTML (18.770 bytes) e display optional; duas folhas CSS somam cerca de 22 KB; o JS inicial soma ~155 KB e TBT é baixo (28,5–42 ms no PT). O LCP observado sem throttling é muito menor que o simulado. Não há evidência para remover fontes, alterar animações ou atribuir a falha à hidratação. LHRs históricos não contêm traces brutos.

| Locale / run | LCP ms | TTFB | Load delay | Load duration | Render delay |
|---|---:|---:|---:|---:|---:|
| PT 1 | 2756 | 457 | 90 | 198 | 2011 |
| PT 2 | 3047 | 454 | 15 | 403 | 2175 |
| PT 3 | 3044 | 454 | 741 | 318 | 1531 |
| EN 1 | 2921 | 455 | 340 | 264 | 1862 |
| EN 2 | 2641 | 455 | 489 | 280 | 1417 |
| EN 3 | 2413 | 454 | 515 | 219 | 1224 |

Hipótese a testar: corrigir a informação de largura responsiva do palco, acrescentar variante intermediária de 448px exclusiva do estudo de caso (mesma qualidade WebP 78, originais e srcsets da home intocados) e adiar requisições da galeria abaixo da dobra até 200px de proximidade, mantendo dimensões intrínsecas, legendas, botões, imagens e fallback sem JS. Não há preload adicional nem mudança de CSS ou de prioridade do LCP. O companion mantém lazy e usa o breakpoint real de 900px. O código é restrito ao BeVans.

Experimento previamente definido: dois builds no mesmo runner gratuito, preflight independente antes dos servidores, três coletas frias por idioma e variante (12 no total), ordem alternada, perfil novo por coleta, Lighthouse 12.6.1 com throttling padrão idêntico à política. Preservar todos os resultados e traces disponíveis. Comparar mediana LCP, fases, requisições, benchmark, TBT, CLS e Performance; verificar se a intervenção reduz transferências iniciais e mantém as interfaces. O experimento não substitui as 54 medições oficiais. A home deve apresentar zero pixels diferentes nas oito combinações; a geometria do palco do BeVans, o conteúdo completo da galeria e os testes existentes devem permanecer preservados. Se o experimento não demonstrar benefício, não promover o candidato nem repetir auditorias aleatoriamente.

## Resultados do experimento fixo

[Run 48211282151](https://github.com/pethersonzada/petherson-dev/actions/runs/48211282151), artifact 16241286050: 12 LHRs, 12 traces, 12 DevTools logs, preflight, capturas e testes preservados. Simulate, reset de armazenamento ativo, DPR 1,75 e viewport 412x823 confirmados.

| Idioma | Performance antes | Performance depois | LCP mediano antes/depois (ms) | Pior LCP antes/depois (ms) |
|---|---|---|---|---|
| PT | 84/98/94 | 97/96/97 | 2581 / 2641 | 3028 / 2644 |
| EN | 97/94/94 | 97/97/97 | 3024 / 2631 | 3029 / 2647 |

O trace conserva o mesmo elemento e área de LCP (103216 pixels). O candidato carrega a variante de 448px (21.186 bytes, em vez de 28.136) e somente uma imagem HTTP inicial; os três outros registros de imagem são SVGs locais data: de zero bytes. A baseline solicita seis imagens HTTP e transfere ~139.445 bytes de imagens. Redução de ~84,8%, sem retirar nenhuma das 12 capturas. A mediana PT do LCP aumentou 60 ms neste par experimental (variação de ~2,3%), mas o pior valor caiu 384 ms, e todas as pontuações do candidato passaram (mediana 97 em ambos idiomas). Não se afirma uma melhora universal da mediana LCP PT. Comparativamente à execução oficial que bloqueou o PR, a mediana PT caiu de 3044 para 2641 ms. O EN teve redução de 393 ms na mediana pareada. CLS zero em todas as coletas. O trace não sustenta mudança de fontes ou CSS: o LCP observado localmente permaneceu próximo de 140–150 ms nos pares finais e a diferença principal é sob simulação. A contenção computacional histórica e a competição de recursos são problemas distintos.

Testes direcionados PT/EN aprovados em Chromium, incluindo 12 imagens, carregamento por proximidade, ampliação, foco e fallback sem JS. Capturas antes/depois em 393/1440 px, claro/escuro e PT/EN confirmaram geometria equivalente do palco e 12 imagens carregadas, sem overflow. O comparativo padronizado da home em oito combinações registrou zero pixels diferentes. A melhoria de transferência e estabilidade de pontuação justifica promover o candidato para a auditoria oficial integral, sem rerun do experimento ou flexibilização da política.

## Regressão de integração e correção de identidade do elemento

A suíte integral Chromium 48212147659 (job 147990810123) expôs uma substituição do nó img durante scrollIntoViewIfNeeded, mesmo com os testes direcionados aprovados. Mantém-se agora o mesmo img desde o placeholder até a imagem real; somente seus atributos são atualizados e o fallback noscript permanece. StaticImage compartilha a construção de props sem alterar seu markup ou os srcsets da home. O teste direcionado foi reforçado para verificar que cada ElementHandle permanece conectado após a rolagem e carrega a imagem real. A suite original não foi reduzida. Nova validação é motivada por esse defeito concreto, não por seleção de pontuações Lighthouse.
