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
    "O GitHub Actions registrou 412 execuções de testes da suíte principal e 151 de integração com PostgreSQL, todas aprovadas. Testei também a criação de turma e o reconhecimento da mesma viagem em dois emuladores Android. O cadastro público está fechado e falta testar o GPS em campo."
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
      ["bevans-motorista", "Painel do motorista: confirmações de ida e volta, passageiros e gestão da turma."],
      ["bevans-notificacoes", "Avisos de início, embarque e encerramento das viagens."],
      ["bevans-login", "Tela de login do aplicativo Android."],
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
      "Marketplace de prestadores com pedidos, orçamentos e agendamento. A versão pública é demonstrativa.",
    stack: ["Next.js", "TypeScript", "React", "PostgreSQL", "Prisma", "Zod"],
    sections: [
  [
    "O problema real",
    "Quem procura um serviço precisa encontrar um prestador, pedir orçamento e combinar um horário. O sistema precisa impedir que dois clientes reservem o mesmo horário."
  ],
  [
    "O que eu construí",
    "O projeto começou como uma interface em Next.js. Evoluí o sistema com PostgreSQL, Prisma, migrations e autenticação por sessão. Implementei pedidos, orçamentos, reservas e avaliações no modo com banco, além de um Design System com Inter, componentes responsivos, demonstração isolada no navegador, recuperação de senha com tokens descartáveis em hash e limites de escrita. A revisão 324dc41 inclui identidade visual oficial e onboarding demo; sem DATABASE_URL, a produção pode iniciar em demo. Falha de banco configurado não aciona troca silenciosa. Envio real de recuperação exige Resend configurado."
  ],
  [
    "Evidências e testes",
    "O CI aprovou os 30 testes unitários, de API e PostgreSQL e os fluxos Playwright no commit 5240678. As seis capturas WebP vêm do Chromium executado com PostgreSQL descartável, contas fictícias e uma contratação auditada. A implantação pública foi verificada em modo demo; banco hospedado e pagamentos reais não foram confirmados."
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

export const cases=[originalCases[0],...additionalCases,...originalCases.slice(1),faceCase];
