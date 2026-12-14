# Revisão editorial e manutenção

Base: 0a07648c44b9fee6494812adb039dffcf247f81b. Nenhum CSS, tema, animação, currículo ou integração externa alterado. Hero sem frase adicional: cargo e stack já comunicam o foco; o interesse em estágio/vaga júnior aparece em Sobre mim. A home exibe BeVans, DevProof e RM Control; catálogo mantém os seis casos. Narrativas PT/EN baseadas no currículo e nos registros dos projetos presentes na main. Informações técnicas, testes, links, limites e privacidade preservados.

## PRs abertos na análise inicial

- #52: refinamento editorial/pesquisa; conflitante. Boa parte das funções de filtro, galeria, evidências e tecnologia já está na main. Não integrar o conjunto antigo; comparar apenas funcionalidades ainda ausentes antes de encerrar.
- #42: Playwright, tipos Node e ESLint; relevante para manutenção, conflitante. Recriar/rebasear e testar separadamente.
- #33: React e tipos React; relevante, conflitante. Validar compatibilidade com Next.js e React DOM; não mesclar automaticamente.
- #31: upload-artifact v6→v7; relevante, conflitante. Revisar os workflows atuais e testar publicação de artefatos.
- #26: download de currículo; obsoleto como implementação porque a main já tem os PDFs PT/EN gerados e botões de download; conflitante. A exigência histórica do binário exato aprovado deve ser comparada antes de fechar.

Nenhum PR fechado ou mesclado. Nenhuma atualização de dependência aplicada.

## Domínio e medição

O código usa https://petherson.dev como origem padrão, canonical e hreflang; GitHub Pages publica a main e valida version.json, rotas e PDFs. O campo homepage do repositório ainda aponta para http://petherson.dev/; recomendar HTTPS, sem alteração automática. Acesso direto ao domínio, www e URL github.io indisponível nesta sessão; redirecionamentos e DNS não confirmados. Umami só envia eventos após opção explícita, UUID válido e hostname canônico; a preferência começa desativada e pode ser revogada. O código omite credenciais e referrer e restringe rotas e nomes de eventos. A configuração efetiva da variável no ambiente de produção e a retenção no painel não foram inspecionadas; não alegar confirmação. Nenhuma licença explícita foi detectada pela API ou árvore de arquivos. Não escolher licença sem autorização.
