export const faceCase={
  "slug": "face-recognition",
  "name": "Face Recognition",
  "stack": [
    "Next.js",
    "FastAPI",
    "PostgreSQL",
    "Python",
    "SQLite",
    "OpenCV",
    "Tkinter",
    "PyInstaller"
  ],
  "repository": "https://github.com/pethersonzada/face-recognition-desktop",
  "languages": [
    "Python",
    "JavaScript",
    "SQL"
  ],
  "type": "Ecossistema web e desktop experimental",
  "summary": "Registro de presença local, alternativa manual e plataforma comercial independente da biometria.",
  "images": [
    [
      "face-recognition-landing",
      "Captura da landing page publicada do Face Recognition, com logo oficial, chamada de presença local e painel desktop ilustrativo."
    ]
  ],
  "sections": [
    [
      "O problema real",
      "Explorar um registro de presença supervisionado com webcam comum, sem depender de hardware biométrico dedicado ou internet contínua. O protótipo de estação única não foi homologado para controle de portas, vigilância ou uso com menores."
    ],
    [
      "Arquitetura e o que eu construí",
      "Organizei três aplicações: landing page e formulário comercial em Next.js na Vercel, API REST FastAPI no Render com PostgreSQL 17 no Neon para solicitações comerciais e Face Recognition Studio 0.3.2 em Python, Tkinter e OpenCV. O desktop oferece presença manual ou comparação facial experimental, descritores locais, intervalo entre registros e exportação CSV/XLSX. SQLite é o armazenamento primário, inclusive offline. O desktop consulta apenas a saúde da API; não envia biometria nem registros de presença."
    ],
    [
      "Evidências e testes",
      "Frontend CI 46262478026, backend CI 46262164175, validação desktop 46262116931 e distribuição Windows x64 46262116851 aprovados. A integração em produção 46261227516 confirmou SQLite, saúde da API e formulário sintético HTTP 202; a execução posterior 46262116872 consta como falha. Vercel registrou o frontend em produção como READY. Não há benchmark de precisão, homologação de campo ou clientes comprovados."
    ],
    [
      "Decisões técnicas: isolamento e privacidade",
      "A API valida origem, consentimentos separados e aviso versionado; limita solicitações a 3 por e-mail e 100 globais por hora. O desktop armazena descritores sem copiar fotos, permite revogação e exclusão e oferece registro manual. SQLite não tem criptografia própria; responsabilidades, retenção e direitos exigem validação operacional e jurídica. Não há certificação LGPD."
    ],
    [
      "Decisões técnicas: distribuição e limites",
      "O pacote Windows x64 portátil e não assinado inclui LBPH. Embeddings dlib exigem instalação separada. Autenticação administrativa, sincronização multiunidade, proteção contra fraude, assinatura e testes físicos em equipamento-alvo estão fora do MVP."
    ]
  ],
  "links": [
    [
      "Visitar plataforma",
      "https://face-recognition-frontend-rho.vercel.app"
    ],
    [
      "Código do desktop",
      "https://github.com/pethersonzada/face-recognition-desktop"
    ],
    [
      "Código do frontend",
      "https://github.com/pethersonzada/face-recognition-frontend"
    ],
    [
      "Código da API",
      "https://github.com/pethersonzada/face-recognition-backend"
    ],
    [
      "Saúde da API",
      "https://face-recognition-backend-dt95.onrender.com/health"
    ],
    [
      "CI frontend",
      "https://github.com/pethersonzada/face-recognition-frontend/actions/runs/46262478026"
    ],
    [
      "CI backend",
      "https://github.com/pethersonzada/face-recognition-backend/actions/runs/46262164175"
    ],
    [
      "CI validação desktop",
      "https://github.com/pethersonzada/face-recognition-desktop/actions/runs/46262116931"
    ],
    [
      "CI distribuição Windows x64",
      "https://github.com/pethersonzada/face-recognition-desktop/actions/runs/46262116851"
    ],
    [
      "Teste ponta a ponta aprovado",
      "https://github.com/pethersonzada/face-recognition-desktop/actions/runs/46261227516"
    ],
    [
      "Teste ponta a ponta posterior com falha",
      "https://github.com/pethersonzada/face-recognition-desktop/actions/runs/46262116872"
    ],
    [
      "Checklist de homologação",
      "https://github.com/pethersonzada/face-recognition-desktop/blob/1759b723680e2946f8f7ec94f1360de95dc332df/docs/validacao-comercial.md"
    ]
  ]
};
export const englishFaceCase={
  "slug": "face-recognition",
  "name": "Face Recognition",
  "stack": [
    "Next.js",
    "FastAPI",
    "PostgreSQL",
    "Python",
    "SQLite",
    "OpenCV",
    "Tkinter",
    "PyInstaller"
  ],
  "repository": "https://github.com/pethersonzada/face-recognition-desktop",
  "languages": [
    "Python",
    "JavaScript",
    "SQL"
  ],
  "type": "Experimental web and desktop ecosystem",
  "summary": "Local attendance, manual alternative and a commercial platform independent of biometric data.",
  "images": [
    [
      "face-recognition-landing",
      "Screenshot of the live Face Recognition landing page, with official logo, local attendance headline and illustrative desktop panel."
    ]
  ],
  "sections": [
    [
      "The real problem",
      "Explore supervised attendance using an ordinary webcam without dedicated biometric hardware or a continuous internet connection. This single-station prototype is not approved for door access control, surveillance or use with minors."
    ],
    [
      "Architecture and what I built",
      "I organized three applications: a Next.js landing page and commercial form on Vercel, a FastAPI REST API on Render with PostgreSQL 17 on Neon for commercial inquiries, and Face Recognition Studio 0.3.2 using Python, Tkinter and OpenCV. The desktop supports manual attendance or experimental facial comparison, local descriptors, a cooldown and CSV/XLSX exports. SQLite is the primary store, including offline operation. The desktop only checks API health; it does not transmit biometrics or attendance records."
    ],
    [
      "Evidence and tests",
      "Frontend CI 46262478026, backend CI 46262164175, desktop validation 46262116931 and Windows x64 distribution 46262116851 passed. Production integration run 46261227516 confirmed SQLite, API health and a synthetic HTTP 202 form submission; subsequent run 46262116872 is recorded as failed. Vercel reported the production frontend as READY. No accuracy benchmark, field acceptance or verified customers are established."
    ],
    [
      "Technical decisions: isolation and privacy",
      "The API validates origin, separate consent flags and a versioned notice; it limits requests to three per email and 100 globally per hour. The desktop stores descriptors without copying photos, supports revocation and deletion and offers manual attendance. SQLite has no application-level encryption; controller duties, retention and rights handling require operational and legal review. No LGPD certification is claimed."
    ],
    [
      "Technical decisions: distribution and limits",
      "The portable unsigned Windows x64 package includes LBPH. Optional dlib embeddings require a separate installation. Administrative authentication, multi-site synchronization, fraud protection, signing and physical camera acceptance remain outside the MVP."
    ]
  ],
  "links": [
    [
      "Visit platform",
      "https://face-recognition-frontend-rho.vercel.app"
    ],
    [
      "Desktop source",
      "https://github.com/pethersonzada/face-recognition-desktop"
    ],
    [
      "Frontend source",
      "https://github.com/pethersonzada/face-recognition-frontend"
    ],
    [
      "API source",
      "https://github.com/pethersonzada/face-recognition-backend"
    ],
    [
      "API health",
      "https://face-recognition-backend-dt95.onrender.com/health"
    ],
    [
      "Frontend CI",
      "https://github.com/pethersonzada/face-recognition-frontend/actions/runs/46262478026"
    ],
    [
      "Backend CI",
      "https://github.com/pethersonzada/face-recognition-backend/actions/runs/46262164175"
    ],
    [
      "Desktop validation CI",
      "https://github.com/pethersonzada/face-recognition-desktop/actions/runs/46262116931"
    ],
    [
      "Windows x64 distribution CI",
      "https://github.com/pethersonzada/face-recognition-desktop/actions/runs/46262116851"
    ],
    [
      "Passing end-to-end test",
      "https://github.com/pethersonzada/face-recognition-desktop/actions/runs/46261227516"
    ],
    [
      "Subsequent failed end-to-end test",
      "https://github.com/pethersonzada/face-recognition-desktop/actions/runs/46262116872"
    ],
    [
      "Acceptance checklist",
      "https://github.com/pethersonzada/face-recognition-desktop/blob/1759b723680e2946f8f7ec94f1360de95dc332df/docs/validacao-comercial.md"
    ]
  ]
};
