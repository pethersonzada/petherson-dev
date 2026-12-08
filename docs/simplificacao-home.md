# Home para recrutamento

Branch isolada: simplificar-home-recrutamento. Nenhuma publicação na main.

## Decisões
- Hero: papel, local, nome, frase solicitada, projetos (âncora), PDF e perfis sociais. Removidos prova, retrato opcional, currículo HTML e e-mail repetidos.
- Menu móvel reaproveita QuickNav, com atalhos, idioma e tema; mantém pesquisa, Esc, Ctrl/Cmd+K e retorno de foco. Desktop preserva navegação.
- Estrada e van mantidas a partir de 760 px; no celular, só gravura de 64 px e conteúdo sem canal reservado.
- Projetos: um título, três cards, uma CTA por card e catálogo no fim. BeVans maior, com duas capturas reais em um único painel, piloto explícito. Verificação API/PostgreSQL, GPS, dados de teste e links de código/demo permanecem nos cases. DevProof e Marketplace conservam suas evidências e links nos cases.
- Sobre: três frases, dez tecnologias, quatro linhas de trajetória. Detalhes permanecem no currículo; referências à formação/experiência foram preservadas.
- Contato mantém e-mail, cópia e LinkedIn; rodapé fica com copyright e GitHub.
- CSS existentes reorganizados; sem biblioteca, seção ou animação nova.

## Contratos de teste
- hero-contact: contato testado em #contato; prova, retrato e duplicações ausentes; continuidade e colisões da estrada ainda verificadas no desktop, ocultação no celular.
- portfolio: links únicos dos projetos, catálogo no fim, perfis sociais, lista compacta e capturas sem legendas. Mantidos testes de eventos, acessibilidade, SEO, currículo, cópia e demonstração.
- interaction-polish: feedback estável no botão real de contato; áreas de toque dos controles dentro do menu móvel.
- content-refinement: três cards no mesmo bloco, ordem das seções e única CTA do BeVans; verificações de cases intactas.
- international: navegação móvel pelo menu; demais verificações de idioma e acessibilidade preservadas.
- evolution/deep-engineering: novo nome acessível do gatilho; ausência de cópia duplicada.
- rota/road-geometry: desktop continua com geometria, movimento, colisões e acessibilidade; no celular verifica estrada/canal ocultos e ausência de overflow. Redimensionamento verifica reativação no desktop.
- revisao-visual: frase, hierarquia, alinhamento à esquerda, catálogo único, gravura compacta e captura nos temas claro/escuro.
- home-recruiter: novo contrato de regressão de conteúdo, menu e navegação em PT/EN, 360/393 px.
- scripts de auditoria e produção: não exigem estrada no celular, preservando verificação de geometria desktop.

## Baseline
Commit original 829a0ea65ae08b72a5fbf01fbe8e8118591d7954. Capturas de 360, 393, 768 e 1440 px, viewport de 844 px, PT/EN, claro/escuro, Chromium. Altura original em 393: PT 6162 px, EN 5851 px. Meta: redução mínima de 35%.
