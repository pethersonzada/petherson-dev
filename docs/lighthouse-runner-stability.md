# Confiabilidade da auditoria Lighthouse no GitHub Actions

## Diagnóstico (main f7b0e25c)

A árvore Git do candidato e do squash merge do PR #49 é idêntica. Nos três artifacts históricos (16236240093, 16237130564, 16237078568; 162 relatórios), os dois únicos resultados individuais de Performance abaixo de 85 ocorreram na primeira coleta da home PT:

| Coleta | Performance | BenchmarkIndex | TBT (ms) | Trabalho da thread principal (ms) | Bytes |
|---|---:|---:|---:|---:|---:|
| Pré-merge | 95 | 2285,5 | 112 | 2091 | 342957 |
| Pós-merge 1 | 64 | 1060 | 1664 | 4281 | 342956 |
| Pós-merge 2 | 55 | 205 | 4134 | 8407 | 342959 |

O Lighthouse 12.6.1 registrou a mesma versão major do Chrome (158), throttling simulado e reset de armazenamento ativo. O segundo relatório reprovado inclui aviso de CPU lenta. Na última tentativa, as 18 medianas ficaram acima ou iguais a 95. A correlação aponta para instabilidade computacional; não é possível identificar retrospectivamente o processo específico ou excluir toda variabilidade da aplicação apenas com LHRs.

## Experimento independente

[Execução 48207178116](https://github.com/pethersonzada/petherson-dev/actions/runs/48207178116), dois runners gratuitos ubuntu-latest, artifacts 16239468222 e 16238289260. Mesma preparação (npm ci, instalação Chromium e build), sem iniciar o servidor ou navegar no portfólio. O probe usa a função computeBenchmarkIndex do próprio Lighthouse 12.6.1 resolvida do pacote @lhci/cli@0.15.1, Chrome do runner e perfis temporários novos. A etapa de contenção usa oito workers de CPU durante uma única sondagem e os encerra no finally; nunca roda na auditoria oficial.

| Runner | Startup (ms / índice) | Três índices em repouso | Inicializações em repouso (ms) | Índice com contenção | Recuperação |
|---|---|---|---|---:|---:|
| Xeon 6975P-C | 10015 / 3066 | 3424,5 / 3524 / 3503 | 529 / 530 / 531 | 584,5 | 3477,5 |
| Xeon 8573C | 5778 / 2222 | 2824,5 / 2788,5 / 2814,5 | 537 / 605 / 536 | 478,5 | 2827 |

- Os dois runners tinham quatro CPUs lógicas, aproximadamente 16 GiB de RAM e pelo menos 13,5 GiB disponíveis durante as sondagens; swap intacta. Não houve evidência de falta de memória.
- A primeira inicialização teve iowait agregado de 36,3% e 38,1%; Chrome ficou em estado D em amostras do segundo runner. As inicializações seguintes levaram 529–605 ms, e a CPU ocupada durante o probe ficou entre 37,8% e 44,3%.
- A contenção controlada levou a ocupação a 100%, aumento de pressão de CPU e índices de 584,5/478,5. A recuperação reproduziu os índices anteriores sem qualquer código da aplicação. Isso comprova que o benchmark detecta contenção, não que os workers artificiais tenham causado as falhas históricas.
- Processos observados: serviços do runner (Runner.Worker/Listener, provisionamento), npm exec, Chrome e serviços residentes (containerd, dockerd, systemd). Nenhum processo de build persistente foi observado após o build nos dois experimentos. Percentuais de ps são médias desde a criação do processo, não medições instantâneas. Os deltas de /proc/stat são a referência para ocupação; PSI, memória, cgroup e amostras de processos são evidência auxiliar.
- O custo inicial de Chrome/arquivos do sistema e a contenção são hipóteses distintas e podem coexistir. A pressão do host físico não é totalmente observável da VM. Não foi atribuído um processo específico às falhas históricas.

## Preflight fixo e política

Após a preparação e antes de iniciar qualquer coleta oficial, executa-se uma inicialização de Chrome em about:blank, registrada, seguida de exatamente três sondagens com novos perfis. Não há loop adaptativo, reexecução automática ou descarte de auditoria. A preparação do executável do navegador não aquece o cache HTTP da aplicação: o servidor não é iniciado pelo preflight, não há navegação no site e cada perfil é destruído. A coleta usa o mesmo Chrome do runner, mesmo LHCI, mesmos parâmetros e reset de armazenamento original.

Critérios, todos obrigatórios para as três sondagens: BenchmarkIndex >= 1600 (entre os dois índices históricos reprovados e o menor índice dos demais 160 relatórios, 1626,5); menor/maior índice >= 0,80 (nas duas séries em repouso, 0,972 e 0,987); inicialização <= 2000 ms (margem superior a três vezes a maior inicialização em repouso, 605 ms, e abaixo das duas inicializações frias de 5778/10015 ms); CPU ocupada <= 80% (as sondagens estáveis ficaram abaixo de 45%, contenção em 100%). Esses limites são de prontidão, não limites Lighthouse; são guardrails empíricos, não garantia estatística de ausência de contenção posterior. Memória e I/O ficam registrados, sem limite arbitrário porque não se observou déficit de memória e o iowait variou durante sondagens estáveis.

Se o preflight falhar, o job falha explicitamente antes da auditoria, preservando o relatório de prontidão; nenhum resultado oficial é fabricado. Se passar, são coletadas exatamente 54 medições oficiais (18 rotas, três cada) e todas passam pelo verificador existente, inclusive as desfavoráveis. Nenhuma medição é descartada pelo benchmark. A auditoria oficial mantém cache frio, throttling, Performance individual >=85 e mediana >=95, acessibilidade, boas práticas e SEO individuais >=95 e CLS zero. Um resultado oficial desfavorável continua reprovando, mesmo com preflight aprovado. Não usar reruns para obter aprovação por sorte.

A investigação pode ser repetida manualmente pelo workflow Diagnóstico de estabilidade Lighthouse, separado do check oficial; todos os artifacts são preservados conforme a retenção configurada. Os testes unitários cobrem aprovação estável, rejeição por contenção, baixa capacidade, inicialização lenta, dispersão e dados incompletos. A validação final depende de uma auditoria integral no PR e da auditoria integral pós-merge, não apenas dos experimentos em about:blank.
