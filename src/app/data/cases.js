import {faceCase} from "./faceCase";
import {additionalCases} from "./additionalCases";
const github = "https://github.com/pethersonzada/";
const originalCases = [
  {
    slug: "bevans",
    name: "BeVans",
    type: "Projeto acadêmico em desenvolvimento",
    summary:
      "O estudante confirma a ida e a volta. O motorista vê quem espera a van e quais pontos fazem parte da viagem.",
    stack: [
      "React Native",
      "Expo",
      "Spring Boot",
      "PostgreSQL",
      "Firebase",
      "Mapbox",
      "Next.js",
      "Oracle Cloud",
    ],
    sections: [
  [
    "O problema real",
    "Uma lista de alunos não diz quem realmente vai pegar a van naquele dia. O motorista precisa saber quem confirmou presença e onde deve parar na ida e na volta."
  ],
  [
    "O que eu construí",
    "Criei o BeVans e desenvolvi sua base técnica de ponta a ponta: app Android em React Native, API REST em Java e Spring Boot, PostgreSQL, login com Firebase e painel web em Next.js. No backend, separei turmas, confirmações de presença e viagens para que ida e volta funcionem de forma independente."
  ],
  [
    "Evidências e testes",
    "1615 execuções de testes aprovadas no backend em 08/12/2026: 1.154 na suíte principal e 461 na integração PostgreSQL, sem falhas, erros ou testes ignorados. O app Android aprovou 748 testes e gerou o APK de prévia. O contrato de navegação entre backend e frontend passou em CI. Na web, 151 testes e 43 cenários de navegador com mocks passaram em 30/11/2026; a verificação HTTP foi somente leitura. A criação de turma e a viagem compartilhada já foram verificadas em dois emuladores. Homologação física e testes de GPS em campo permanecem pendentes."
  ],
  [
    "Decisões técnicas: presença e execução",
    "Separei turma, presença por data/sentido e execução para que alterações de presença não confundam viagens distintas."
  ],
  [
    "Decisões técnicas: identidade e roteiro",
    "A API valida tokens Firebase e autorização de recursos. O OR-Tools mantém extremos fixos e ordena pontos intermediários por distância geográfica, sem prometer previsão de trânsito."
  ]
],
    images: [
      ["bevans-painel-atual","Painel do motorista: confirmações de ida e volta, passageiros e gestão da turma."],
      ["bevans-navegacao-escura","Navegação da viagem com instruções, próxima parada e previsão de chegada no tema escuro."],
      ["bevans-navegacao-clara","Navegação durante a viagem no tema claro."],
      ["bevans-rota-escura","Visão ampliada do percurso e das paradas no tema escuro."],
      ["bevans-rota-clara","Visão ampliada do percurso e das paradas no tema claro."],
      ["bevans-login-claro","Tela de login do aplicativo Android no tema claro."],
      ["bevans-login-escuro","Tela de login do aplicativo Android no tema escuro."],
      ["bevans-perfil-atual","Perfil do motorista e configurações da conta."],
      ["bevans-notificacoes","Avisos de início, embarque e encerramento das viagens."],
      ["revisao","Motorista revisa turno, capacidade e trajeto antes de criar a turma."],
      ["turma","Confirmação de criação da turma de teste no Android."],
      ["rotas","Filtros do catálogo de rotas públicas no tema escuro."],
    ],
    links: [
      ["Abrir o BeVans na web", "https://bevans-webapp.vercel.app"],
      ["Código do app", github + "bevans-frontend"],
      ["Código da API", github + "bevans-backend"],
      ["CI do backend", "https://github.com/pethersonzada/bevans-backend/actions/runs/48062353956"],
      ["Código do webapp", github + "bevans-frontend/tree/main/apps/web"],
      ["Agente de suporte", github + "bevans-agente"],
      [
        "Registro da validação em emuladores",
        github + "bevans-frontend/blob/3fabc1a/docs/validacao-turma-guiada.md",
      ],
      ["CI do app Android", github + "bevans-frontend/actions/runs/48108327727"],
      ["Build do APK de prévia", github + "bevans-frontend/actions/runs/48108794996"],
      ["Contrato de navegação backend/app", github + "bevans-backend/actions/runs/48108361796"],
      ["CI de qualidade web", github + "bevans-frontend/actions/runs/49596735032"],
      ["Testes de navegador web com mocks", github + "bevans-frontend/actions/runs/49596734946"],
      ["Workflow de verificação HTTP web (somente leitura)", github + "bevans-frontend/actions/workflows/deploy-http-smoke.yml"],
    ],
  },
  {
    slug: "marketplace-de-servicos",
    name: "Marketplace de Serviços",
    type: "Projeto acadêmico full stack",
    summary:
      "Pedidos, orçamentos e reservas, com bloqueio de horários sobrepostos no banco. A demonstração pública não usa pagamentos reais.",
    stack: ["Next.js", "TypeScript", "React", "PostgreSQL", "Prisma", "Zod"],
    sections: [
  [
    "O problema real",
    "Quem procura um serviço precisa encontrar um prestador, pedir orçamento e combinar um horário. O sistema precisa impedir que dois clientes reservem o mesmo horário."
  ],
  [
    "O que eu construí",
    "Evoluí uma interface Next.js para um sistema com Prisma, PostgreSQL, autenticação por sessão, pedidos, orçamentos, reservas e avaliações. Implementei uma demonstração isolada, recuperação de senha e limites de escrita."
  ],
  [
    "Evidências e testes",
    "Testes automatizados de API, banco e navegação passaram. As telas mostram uma contratação com dados fictícios em PostgreSQL descartável. A demonstração pública não usa pagamentos reais; banco hospedado não foi confirmado."
  ],
  [
    "Decisões técnicas: estados auditáveis",
    "Transições de solicitação são validadas e registradas em StatusEvent com autor e data. Índice parcial garante um único orçamento aceito."
  ],
  [
    "Decisões técnicas: concorrência e dinheiro",
    "Transação e restrição de exclusão GiST impedem sobreposição de reservas ativas por prestador; horários adjacentes são permitidos. Preços em centavos inteiros. O modo demo é escolhido sem banco configurado; falhas de um banco configurado não trocam os dados silenciosamente. Envio de recuperação por e-mail exige Resend configurado."
  ]
],
    images: [
  [
    "marketplace",
    "Home com busca e categorias, em ambiente PostgreSQL de teste."
  ],
  [
    "marketplace-categoria",
    "Categorias de serviços com navegação por especialidade."
  ],
  [
    "marketplace-catalogo",
    "Catálogo com profissionais e preços fictícios persistidos."
  ],
  [
    "marketplace-perfil",
    "Perfil profissional dinâmico com serviço e avaliação de teste."
  ],
  [
    "marketplace-dashboard",
    "Dashboard do cliente de teste com solicitações e estados."
  ],
  [
    "marketplace-timeline",
    "Timeline auditada da contratação concluída no ambiente de CI."
  ]
],
    links: [
      [
        "Explorar o protótipo",
        "https://marketplace-services-zeta.vercel.app/home",
      ],
      ["Código e arquivo Figma", github + "marketplace-services"],
      ["CI de qualidade e banco", "https://github.com/pethersonzada/marketplace-services/actions/runs/46257695260"],
    ],
  },
  {
    slug: "helpdesk-ti",
    name: "HelpDesk TI",
    type: "Projeto acadêmico de arquitetura de software",
    summary:
      "Chamados, usuários e equipamentos em três serviços. Uma falha no inventário afeta só as operações que dependem dele.",
    stack: ["Python", "FastAPI", "SQLAlchemy", "SQLite", "Docker Compose"],
    sections: [
  [
    "O problema real",
    "Dividir um help desk monolítico em serviços sem exigir que o usuário troque de interface."
  ],
  [
    "O que eu construí",
    "Configurei o gateway e bancos SQLite por serviço, adaptei chamadas HTTP e escrevi testes de integração e autorização no projeto acadêmico. O monólito original permanece para comparação."
  ],
  [
    "Evidências e testes",
    "O teste de indisponibilidade confirma que chamados ligados a equipamentos falham de forma controlada quando o inventário para. Chamados independentes continuam funcionando. Testado localmente em Docker Compose; hospedagem pública não comprovada."
  ],
  [
    "Decisões técnicas: persistência independente",
    "Cada serviço grava no próprio SQLite. Referências lógicas e consultas HTTP substituem dependência direta entre bancos."
  ],
  [
    "Decisões técnicas: falha parcial e autorização",
    "Requisições encaminham JWT e têm timeout. Operações dependentes falham de forma controlada; mudanças de perfil podem demorar até a expiração do token. Fila assíncrona permanece evolução futura."
  ]
],
    images: [
      [
        "painel",
        "Painel de chamados e formulário de abertura no ambiente de demonstração.",
      ],
      ["resolvido", "Chamado resolvido no painel do HelpDesk TI."],
    ],
    links: [
      ["Código e instruções de execução", github + "helpdesk-ti"],
      [
        "Ver teste de indisponibilidade",
        github + "helpdesk-ti/blob/005c74c/tests-integracao/test_falha.py",
      ],
    ],
  },
];

export const cases=[originalCases[0],...additionalCases,...originalCases.slice(1),faceCase];
