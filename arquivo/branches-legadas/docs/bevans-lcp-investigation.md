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
