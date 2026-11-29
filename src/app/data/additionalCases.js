export const additionalCases=[
  {
    "slug": "devproof",
    "name": "DevProof",
    "stack": [
      "Next.js",
      "TypeScript",
      "React",
      "GitHub REST API",
      "Playwright"
    ],
    "images": [
      [
        "devproof-home",
        "Página inicial do DevProof, com importação de repositórios públicos do GitHub."
      ],
      [
        "devproof-resume",
        "Editor de currículo com prévia e exportação em PDF, usando dados de demonstração."
      ]
    ],
    "repository": "https://github.com/pethersonzada/devproof",
    "languages": [
      "TypeScript",
      "JavaScript",
      "CSS"
    ],
    "type": "Projeto pessoal · MVP",
    "summary": "Transforma repositórios públicos do GitHub em evidências para currículo e entrevistas.",
    "sections": [
      [
        "O problema real",
        "Quem está começando na área costuma ter projetos no GitHub, mas nem sempre sabe explicar o que construiu ou demonstrar suas competências em uma entrevista."
      ],
      [
        "O que eu construí",
        "Desenvolvi uma aplicação que importa repositórios públicos, identifica sinais técnicos no código e na documentação, compara requisitos de vagas e permite montar um currículo editável com referências às fontes. O usuário pode revisar, salvar localmente e imprimir o currículo."
      ],
      [
        "Evidências e testes",
        "O GitHub Actions executa checagem de tipos, testes do motor e da API, build e Playwright com respostas simuladas. A execução de referência foi aprovada. O MVP não exige conta, não usa banco de dados nem serviço de IA e ainda não tem cobrança ativa."
      ],
      [
        "Decisão técnica: evidência rastreável",
        "Usei regras determinísticas para identificar tecnologias e sinais no código, com links fixados ao commit analisado. O motor não executa código externo nem atribui autoria exclusiva ou senioridade."
      ],
      [
        "Decisão técnica: privacidade e limites",
        "As chamadas ao GitHub ocorrem no servidor. Cache curto e limites por instância reduzem chamadas repetidas. O currículo fica na aba por padrão; salvamento local e backup são ações explícitas. Limites distribuídos ainda são necessários antes de escalar."
      ]
    ],
    "links": [
      [
        "Código do DevProof",
        "https://github.com/pethersonzada/devproof"
      ],
      [
        "Abrir DevProof",
        "https://devproof-six.vercel.app"
      ],
      [
        "CI do DevProof",
        "https://github.com/pethersonzada/devproof/actions/runs/45881233576"
      ],
      [
        "Documentação",
        "https://github.com/pethersonzada/devproof/blob/main/README.md"
      ]
    ]
  },
  {
    "slug": "rm-control",
    "name": "RM Control",
    "stack": [
      "React",
      "TypeScript",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Firebase",
      "SQLAlchemy",
      "Alembic",
      "Docker"
    ],
    "images": [
      [
        "rm-control-overview",
        "Painel de operações e financeiro no modo demonstrativo."
      ],
      [
        "rm-control-import",
        "Prévia de importação com conferência de chamados e dados sintéticos."
      ],
      [
        "rm-control-tickets",
        "Listagem de chamados com filtros e exportação CSV, no modo demonstrativo."
      ]
    ],
    "repository": "https://github.com/pethersonzada/rm-control-backend",
    "languages": [
      "Python",
      "TypeScript",
      "SQL",
      "CSS"
    ],
    "type": "Projeto pessoal · Homologação",
    "summary": "Sistema de gestão de ocorrências logísticas, chamados, importação de planilhas e conferências.",
    "sections": [
      [
        "O problema real",
        "Registros de ocorrências, produtos, chamados e conferências precisam ser organizados por loja, com histórico e controle de acesso. A importação de planilhas não pode duplicar registros nem presumir valores financeiros."
      ],
      [
        "O que eu construí",
        "Desenvolvi um painel React e uma API FastAPI, com PostgreSQL, migrations Alembic e autenticação Firebase na homologação. Implementei prévia de importação XLSX, chamados, histórico, filtros, relatórios e controle de acesso por organização e loja."
      ],
      [
        "Evidências e testes",
        "Os CIs de frontend e backend passaram. O frontend inclui jornada com API real e PostgreSQL descartável, identidade simulada e dados sintéticos, cobrindo isolamento de loja, chamados, exportação XLSX e importação. Os ambientes atuais são exclusivamente de teste; não há uso corporativo autorizado comprovado."
      ],
      [
        "Decisão técnica: importação segura",
        "A prévia identifica registros novos, atualizados, iguais e conflitos. A confirmação revalida permissões e conflitos dentro de transação e usa chave de idempotência para reenvios."
      ],
      [
        "Decisão técnica: autorização e auditoria",
        "O backend restringe operações por organização e loja, exige vínculo ativo e registra alterações. Valores ausentes permanecem nulos; regras financeiras e conversões dependem de fontes validadas. Não há integração oficial de abertura de chamados externos."
      ]
    ],
    "links": [
      [
        "Código do frontend",
        "https://github.com/pethersonzada/rm-control-frontend"
      ],
      [
        "Código do backend",
        "https://github.com/pethersonzada/rm-control-backend"
      ],
      [
        "CI do frontend",
        "https://github.com/pethersonzada/rm-control-frontend/actions/runs/45928196553"
      ],
      [
        "CI do backend",
        "https://github.com/pethersonzada/rm-control-backend/actions/runs/45927722606"
      ],
      [
        "Ambiente de homologação (requer acesso)",
        "https://rm-control-frontend.vercel.app"
      ]
    ]
  }
];
export const additionalEnglishCases=[
  {
    "slug": "devproof",
    "name": "DevProof",
    "stack": [
      "Next.js",
      "TypeScript",
      "React",
      "GitHub REST API",
      "Playwright"
    ],
    "images": [
      [
        "devproof-home",
        "DevProof home screen for importing public GitHub repositories."
      ],
      [
        "devproof-resume",
        "Resume editor with preview and PDF export, using demonstration data."
      ]
    ],
    "repository": "https://github.com/pethersonzada/devproof",
    "languages": [
      "TypeScript",
      "JavaScript",
      "CSS"
    ],
    "type": "Personal project · MVP",
    "summary": "Turns public GitHub repositories into evidence for resumes and interviews.",
    "sections": [
      [
        "The problem",
        "Early-career developers often have projects on GitHub but struggle to explain what they built and demonstrate their skills in interviews."
      ],
      [
        "What I built",
        "I built an application that imports public repositories, finds technical signals in code and documentation, compares job requirements and creates an editable resume with source references. Users can review, save locally and print their resume."
      ],
      [
        "Evidence and tests",
        "GitHub Actions runs type checks, engine and API tests, builds and Playwright with mocked responses. The reference run passed. The MVP requires no account, database or AI service and has no active billing."
      ],
      [
        "Technical decision: traceable evidence",
        "I used deterministic rules to identify technologies and source signals, with links pinned to the analyzed commit. The engine does not execute external code or infer exclusive authorship or seniority."
      ],
      [
        "Technical decision: privacy and limits",
        "GitHub calls run on the server. Short-lived caching and per-instance limits reduce repeated calls. Resume data stays in the browser tab by default; local saves and backups are explicit. Distributed limits are still needed before scaling."
      ]
    ],
    "links": [
      [
        "DevProof source",
        "https://github.com/pethersonzada/devproof"
      ],
      [
        "Open DevProof",
        "https://devproof-six.vercel.app"
      ],
      [
        "DevProof CI",
        "https://github.com/pethersonzada/devproof/actions/runs/45881233576"
      ],
      [
        "Documentation",
        "https://github.com/pethersonzada/devproof/blob/main/README.md"
      ]
    ]
  },
  {
    "slug": "rm-control",
    "name": "RM Control",
    "stack": [
      "React",
      "TypeScript",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Firebase",
      "SQLAlchemy",
      "Alembic",
      "Docker"
    ],
    "images": [
      [
        "rm-control-overview",
        "Operations and finance dashboard in demo mode."
      ],
      [
        "rm-control-import",
        "Import preview with ticket validation and synthetic data."
      ],
      [
        "rm-control-tickets",
        "Ticket list with filters and CSV export in demo mode."
      ]
    ],
    "repository": "https://github.com/pethersonzada/rm-control-backend",
    "languages": [
      "Python",
      "TypeScript",
      "SQL",
      "CSS"
    ],
    "type": "Personal project · Test environment",
    "summary": "Logistics incident management, ticket tracking, spreadsheet imports and inventory checks.",
    "sections": [
      [
        "The problem",
        "Incident records, products, tickets and checks need to be organized by store, with access controls and a history of changes. Spreadsheet imports must not duplicate records or guess financial values."
      ],
      [
        "What I built",
        "I built a React dashboard and FastAPI backend with PostgreSQL, Alembic migrations and Firebase authentication in the test environment. Features include XLSX import previews, tickets, history, filters, reports and organization/store access controls."
      ],
      [
        "Evidence and tests",
        "The frontend and backend CI runs passed. Frontend integration tests use the real API and a disposable PostgreSQL database, simulated identity and synthetic data. They cover store isolation, tickets, XLSX export and import. Current environments are for testing only; authorized corporate use has not been established."
      ],
      [
        "Technical decision: safe imports",
        "The preview identifies new, updated, unchanged and conflicting records. Confirmation revalidates permissions and conflicts in a transaction and uses idempotency keys for retries."
      ],
      [
        "Technical decision: authorization and audit history",
        "The backend restricts operations by organization and store, requires an active membership and records changes. Missing financial values stay null; rules and conversions need validated sources. There is no official external ticket integration."
      ]
    ],
    "links": [
      [
        "Frontend source",
        "https://github.com/pethersonzada/rm-control-frontend"
      ],
      [
        "Backend source",
        "https://github.com/pethersonzada/rm-control-backend"
      ],
      [
        "Frontend CI",
        "https://github.com/pethersonzada/rm-control-frontend/actions/runs/45928196553"
      ],
      [
        "Backend CI",
        "https://github.com/pethersonzada/rm-control-backend/actions/runs/45927722606"
      ],
      [
        "Test environment (access required)",
        "https://rm-control-frontend.vercel.app"
      ]
    ]
  }
];
