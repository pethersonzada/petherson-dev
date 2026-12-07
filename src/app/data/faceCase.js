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
      "Captura da landing page do Face Recognition na revisão visual, com logo oficial e caderneta de presença ilustrativa."
    ],
    ["face-recognition-desktop","Janela real de operação local do aplicativo desktop, em ambiente de teste sem câmera ou pessoas reais."],
    ["face-recognition-pessoas","Tela real de cadastro e biometria, com banco de teste vazio."]
  ],
  "sections": [
    [
      "O problema real",
      "Explorar um registro de presença supervisionado com webcam comum, sem depender de hardware biométrico dedicado ou internet contínua. O protótipo de estação única não foi homologado para controle de portas, vigilância ou uso com menores."
    ],
    [
      "Arquitetura e o que eu construí",
      "Construí uma landing page Next.js, uma API FastAPI para contatos comerciais com PostgreSQL no Neon e um aplicativo Python para presença manual ou comparação facial experimental. A presença e a biometria ficam no SQLite local, inclusive sem internet. O desktop consulta apenas a disponibilidade da API."
    ],
    [
      "Evidências e testes",
      "Testes do frontend, API e desktop passaram; o pacote Windows x64 foi gerado. A integração ponta a ponta com dados fictícios confirmou presença local, disponibilidade da API e envio do formulário em produção. Não há precisão biométrica medida nem homologação de campo."
    ],
    [
      "Decisões técnicas: isolamento e privacidade",
      "A API valida origem, consentimentos separados e aviso versionado; limita solicitações a 3 por e-mail e 100 globais por hora. O desktop armazena descritores sem copiar fotos, permite revogação e exclusão e oferece registro manual. Descritores faciais são dados biométricos sensíveis. A operação real exige base legal adequada, consentimento específico e explícito quando aplicável, transparência e alternativa manual. SQLite não tem criptografia própria; responsabilidades, retenção e direitos exigem validação operacional e jurídica. Não há certificação LGPD."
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
      "Integração ponta a ponta aprovada",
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
      "Screenshot of the Face Recognition landing page in the visual review, with its official logo and illustrative attendance ledger."
    ],
    ["face-recognition-desktop","Actual local operation window of the desktop app, in a test environment without a camera or real people."],
    ["face-recognition-pessoas","Actual enrollment and biometric registration screen, with an empty test database."]
  ],
  "sections": [
    [
      "The real problem",
      "Explore supervised attendance using an ordinary webcam without dedicated biometric hardware or a continuous internet connection. This single-station prototype is not approved for door access control, surveillance or use with minors."
    ],
    [
      "Architecture and what I built",
      "I built a Next.js landing page, a FastAPI commercial contact API with PostgreSQL on Neon, and a Python app for manual attendance or experimental facial comparison. Attendance and biometrics remain in local SQLite, even offline. The desktop only checks API availability."
    ],
    [
      "Evidence and tests",
      "Frontend, API and desktop tests passed; the Windows x64 package was built. End-to-end integration with fictional data confirmed local attendance, API availability and production form submission. No measured biometric accuracy or field acceptance is established."
    ],
    [
      "Technical decisions: isolation and privacy",
      "The API validates origin, separate consent flags and a versioned notice; it limits requests to three per email and 100 globally per hour. The desktop stores descriptors without copying photos, supports revocation and deletion and offers manual attendance. Facial descriptors are sensitive biometric data. Real-world operation requires an appropriate legal basis, specific and explicit consent when applicable, transparency and a manual alternative. SQLite has no application-level encryption; controller duties, retention and rights handling require operational and legal review. No LGPD certification is claimed."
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
      "Passing end-to-end integration",
      "https://github.com/pethersonzada/face-recognition-desktop/actions/runs/46262116872"
    ],
    [
      "Acceptance checklist",
      "https://github.com/pethersonzada/face-recognition-desktop/blob/1759b723680e2946f8f7ec94f1360de95dc332df/docs/validacao-comercial.md"
    ]
  ]
};
