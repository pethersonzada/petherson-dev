const github = "https://github.com/pethersonzada/";
export const cases = [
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
    "Uma lista fixa não informa quem vai hoje. O motorista precisa saber quais passageiros e paradas fazem parte de cada viagem, na ida e na volta."
  ],
  [
    "O que eu construí",
    "Idealizei, arquitetei e desenvolvi o ecossistema BeVans de ponta a ponta: app Android em React Native, API REST em Java Spring Boot, PostgreSQL, autenticação Firebase e painel web em Next.js. Conduzi a base técnica e o repositório principal do projeto acadêmico. Separei turma, presença e execução para permitir viagens independentes no mesmo dia."
  ],
  [
    "Evidências e testes",
    "No CI do backend, 412 execuções de testes na suíte principal e 151 na integração PostgreSQL passaram sem falhas ou erros. A homologação com dois emuladores confirmou persistência da turma após reinício e reconhecimento da mesma viagem. Cadastro público fechado; teste de GPS em campo pendente."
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
      [
        "revisao",
        "Motorista revisa turno, capacidade e trajeto antes de criar a turma.",
      ],
      ["turma", "Confirmação de criação da turma de teste no Android."],
      ["rotas", "Filtros do catálogo de rotas públicas no tema escuro."],
    ],
    links: [
      ["Abrir o BeVans na web", "https://bevans-webapp.vercel.app"],
      ["Código do app", github + "bevans-frontend"],
      ["Código da API", github + "bevans-backend"],
      ["CI do backend", "https://github.com/pethersonzada/bevans-backend/actions/runs/46163405092"],
      ["Código do webapp", github + "bevans-webapp"],
      ["Agente de suporte", github + "bevans-agente"],
      [
        "Registro da homologação",
        github + "bevans-frontend/blob/3fabc1a/docs/validacao-turma-guiada.md",
      ],
    ],
  },
  {
    slug: "marketplace-de-servicos",
    name: "Marketplace de Serviços",
    type: "Projeto acadêmico full stack",
    summary:
      "Catálogo, solicitações, orçamentos e agenda com PostgreSQL e Prisma; deploy público demonstrativo.",
    stack: ["Next.js", "TypeScript", "React", "PostgreSQL", "Prisma", "Zod"],
    sections: [
  [
    "O problema real",
    "Encontrar um prestador é só o início: orçamento, aceite e agenda precisam manter regras consistentes e evitar reservas simultâneas."
  ],
  [
    "O que eu construí",
    "Evoluí o projeto acadêmico em equipe de uma interface Next.js para uma arquitetura full-stack com Route Handlers, Prisma ORM, PostgreSQL, migrations e autenticação por sessão revogável. O modo database implementa catálogo, solicitações, orçamentos, agenda e avaliações."
  ],
  [
    "Evidências e testes",
    "CI de qualidade e banco aprovado no commit dd648ad: migrations, seed repetível, testes unitários, API, integração PostgreSQL e smoke de navegador. O endereço público permanece demonstrativo, sem banco hospedado confirmado. Checkout sem coleta de cartão ou cobrança real."
  ],
  [
    "Decisões técnicas: estados auditáveis",
    "Transições de solicitação são validadas e registradas em StatusEvent com autor e data. Índice parcial garante um único orçamento aceito."
  ],
  [
    "Decisões técnicas: concorrência e dinheiro",
    "Transação e restrição de exclusão GiST impedem sobreposição de reservas ativas por prestador; horários adjacentes são permitidos. Preços em centavos inteiros, sem aritmética monetária de ponto flutuante."
  ]
],
    images: [
      ["marketplace", "Página inicial do protótipo com categorias e serviços."],
      [
        "marketplace-categoria",
        "Tela de categorias do marketplace em execução local.",
      ],
    ],
    links: [
      [
        "Explorar o protótipo",
        "https://marketplace-services-zeta.vercel.app/home",
      ],
      ["Código e arquivo Figma", github + "marketplace-services"],
      ["CI de qualidade e banco", "https://github.com/pethersonzada/marketplace-services/actions/runs/46217209095"],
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
    "O teste de falha do Inventário documenta HTTP 503 ao abrir chamado vinculado a equipamento. Listar chamados e criar chamado sem equipamento continuam disponíveis. Execução local em Docker Compose; hospedagem pública não comprovada."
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
