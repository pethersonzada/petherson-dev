# Evolução do portfólio

## Validação
- Executar npm run lint, npm run build e npm test com Chromium instalado.
- Rodar Lighthouse em produção, nas duas línguas, em viewport móvel e desktop. Registrar URL, versão, data, configuração e relatórios. Meta >= 95 por categoria; nenhuma nota foi presumida.
- Verificar navegação, zoom, leitor físico (TalkBack/VoiceOver), teclado, contraste e modais em 360, 375, 390 e 430 px.
- Confirmar metadados, canonical, hreflang, sitemap e imagem social nas 12 páginas.
- GitHub: três repositórios consultados no servidor com cache de uma hora e timeout. Falha exibe links sem dados inventados. Nenhum token ou biblioteca adicional.
- PDF: gerado em todo build a partir do currículo HTML publicado; não exige upload. O hash é calculado durante a geração. Testar ambos os idiomas.
- Umami: coleta continua desligada sem ID público e consentimento.
- Search Console: verificar propriedade e inspecionar URLs; o sitemap agora inclui português e inglês.

## Configuração no GitHub Pages
Em Settings > Secrets and variables > Actions > Variables, adicionar NEXT_PUBLIC_UMAMI_WEBSITE_ID (UUID do site Umami, após autorização) e NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION (somente o valor content da tag HTML). A variável GOOGLE_SITE_VERIFICATION continua aceita para compatibilidade. Sem valores, a medição fica desligada e a tag de verificação não é emitida. Fazer novo deploy após configurar.

## Diagnóstico de CI
Run 46204428186: 25 aprovados e 11 falhas; build estático de 17 páginas aprovado. Dez testes apontam label-content-name-mismatch; o teste da demonstração encontra dois botões Próxima. Corrigir rótulos globais e restringir seletor ao componente, mantendo Axe ativo. Relatórios de falha ficam disponíveis como artefato.

A execução 46204915718 confirmou 35/36 testes aprovados; o único restante foi o nome acessível do link .feature na home inglesa. O nome agora inclui o texto visível BeVans Explore case. Cache v5 e upload-artifact v6 usam Node 24, conforme os action.yml oficiais.

A execução 46205065923 ainda reprovou o link .feature. A correção definitiva remove o aria-label duplicado e marca as capturas como decorativas dentro do link, deixando a legenda visível ser o próprio nome acessível. O PDF passa a usar conteúdo compartilhado com o HTML e geração automática.
