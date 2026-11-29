const root="https://github.com/pethersonzada/";
const source=(repo,sha,path)=>root+repo+"/blob/"+sha+"/"+path;
const b=(path)=>source("bevans-backend","f5faea25140a3e0ae00ae5b6b4a217122d37f9ee",path);
const h=(path)=>source("helpdesk-ti","005c74c72ff3714430e68d7562110074810abd75",path);
const w=(path)=>source("bevans-webapp","db59047e026dfad895406070f3c7ee8c9ebb9d45",path);
const m=(path)=>source("marketplace-services","324dc41c692e5886f8dddce7f0a554d738ff64a0",path);
export const technical={
 bevans:{
  repo:root+"bevans-backend",languages:["Java","TypeScript"],infra:[
   ["GitHub Actions","Maven · CI","Testes de API e PostgreSQL isolado; não publica automaticamente a VM.","API tests and isolated PostgreSQL validation; does not automatically deploy the VM.",b(".github/workflows/backend-tests.yml")],
   ["Vercel","Next.js","Plataforma web publicada; cadastro público fechado conforme README.","Published web platform; public registration is closed according to the README.",w("README.md")],
   ["Oracle Cloud / Nginx","Spring Boot · PM2","Topologia descrita na preparação de produção. Inventário efetivo da VM não foi verificado.","Topology documented in the production preparation guide. The actual VM configuration has not been verified.",b("docs/preparacao-producao.md")],
   ["PostgreSQL","SQL","Banco relacional; migrações e privilégios precisam de validação antes de deploy.","Relational database; migrations and privileges require validation before deployment.",b("docs/preparacao-producao.md")],
   ["Firebase","Auth","Identidade validada pelo servidor; credenciais administrativas fora do cliente.","Server-validated identity; administrative credentials stay outside the client.",b("docs/openapi-api.md")]
  ],edges:[[0,2],[1,2],[2,3],[2,4]],
  api:[
   {method:"GET",path:"/health",auth:["Público","Public"],request:"GET /health",response:"200 OK\nOK",desc:["Liveness da API; não comprova saúde do banco.","API liveness; does not establish database health."],source:b("src/main/java/com/bevans/controller/HealthController.java")},
   {method:"POST",path:"/rota/confirmar",auth:["Firebase Bearer; passageiro aprovado","Firebase Bearer; approved passenger"],request:"POST /rota/confirmar?usuarioId={userId}&turmaId={groupId}&status=LIMPAR\nAuthorization: Bearer <token>",response:"200 OK\nSUCESSO",desc:["Exemplo de contrato: LIMPAR remove presença existente. IDs são parâmetros simbólicos. Não executar contra dados reais.","Contract example: LIMPAR clears existing attendance. IDs are placeholders. Do not run against real data."],source:b("src/main/java/com/bevans/controller/RotaController.java")},
   {method:"GET",path:"/turmas/{id}/vagas",auth:["Motorista responsável","Assigned driver"],request:"GET /turmas/{id}/vagas\nAuthorization: Bearer <token>",response:"200 OK\nVagasTurmaDTO",desc:["Retorna capacidade e vagas; o tipo é o DTO real, sem inventar campos.","Returns capacity and vacancies; the actual DTO type is shown without invented fields."],source:b("src/main/java/com/bevans/controller/TurmaController.java")}
  ]
 },
 "helpdesk-ti":{
  repo:root+"helpdesk-ti",languages:["Python","JavaScript"],infra:[
   ["GitHub Actions","pytest · pip-audit","Testes de integração, Compose e indisponibilidade controlada.","Integration tests, Compose and controlled outages.",h("README.md")],
   ["Docker Compose","Local","Ambiente reproduzível; não há hospedagem pública comprovada.","Reproducible environment; public hosting is not established.",h("docker-compose.yml")],
   ["Gateway :8000","FastAPI","Somente gateway publica porta no host local.","Only the gateway publishes a local host port.",h("docker-compose.yml")],
   ["3 services","FastAPI","Usuários, Inventário e Chamados em contêineres separados.","Users, Inventory and Tickets run in separate containers.",h("README.md")],
   ["3 SQLite volumes","SQLAlchemy","Persistência isolada por serviço e segredo JWT em volume separado.","Per-service persistence and a separate JWT secret volume.",h("docker-compose.yml")]
  ],edges:[[0,1],[1,2],[2,3],[3,4]],
  api:[
   {method:"GET",path:"/saude",auth:["Público","Public"],request:"GET /saude",response:'200 OK\n{"servicos":{"usuarios":"ok","inventario":"ok","chamados":"ok"}}',desc:["Resposta parcial conferida no teste de integração.","Partial response verified in the integration test."],source:h("tests-integracao/test_fluxo.py")},
   {method:"POST",path:"/chamados",auth:["JWT","JWT"],request:'POST /chamados\nAuthorization: Bearer <token>\nContent-Type: application/json\n\n{"titulo":"Solicitação sem equipamento","descricao":"Não depende do inventário.","prioridade":"baixa"}',response:"201 Created",desc:["O teste demonstra criação sem equipamento mesmo com Inventário parado. Payload de teste, não dados reais.","The test demonstrates ticket creation without equipment during an Inventory outage. Test payload, not real data."],source:h("tests-integracao/test_falha.py")},
   {method:"POST",path:"/chamados",auth:["JWT","JWT"],request:'POST /chamados\nAuthorization: Bearer <token>\nContent-Type: application/json\n\n{"titulo":"Falha controlada no inventário","descricao":"A API deve responder sem travar.","prioridade":"alta","ativo_id":1}',response:"503 Service Unavailable\nJSON detail: contains indisponível",desc:["Falha esperada somente quando Inventário está indisponível, comprovada no teste.","Expected failure only when Inventory is unavailable, verified by the test."],source:h("tests-integracao/test_falha.py")}
  ]
 },
 "marketplace-de-servicos":{
 repo:root+"marketplace-services",languages:["TypeScript","JavaScript","SQL","CSS"],infra:[
 ["GitHub Actions","Quality · PostgreSQL","CI aprovado: lint, testes, build, auditoria e integração com banco efêmero.","CI passed: lint, tests, build, audit and ephemeral database integration.",m(".github/workflows/marketplace.yml")],
 ["Next.js","App Router · API","Modo demo isolado no navegador ou database; Route Handlers, recuperação de conta e limites de escrita.","Isolated browser demo or database mode; route handlers, password recovery and write limits.",m("README.md")],
 ["Vercel","Demo","Deploy público demonstrativo; banco hospedado não confirmado.","Public demo deployment; hosted database not confirmed.",m("README.md")],
 ["PostgreSQL","Prisma · migrations","Sessões, estados, orçamentos e reservas; constraints de integridade.","Sessions, states, quotes and bookings; integrity constraints.",m("Code/marketplace_services_nextjs/prisma/schema.prisma")],
 ["Booking","GiST · transações","Exclusão de intervalos ativos sobrepostos por prestador.","Excludes overlapping active time ranges per provider.",m("Code/marketplace_services_nextjs/prisma/migrations/20261129000000_initial/migration.sql")]
 ],edges:[[0,1],[1,2],[1,3],[3,4]],api:[
 {method:"GET",path:"/api/auth/session",auth:["Cookie de sessão","Session cookie"],request:"GET /api/auth/session",response:'200 OK\n{"user":null}',desc:["Consulta a sessão no modo database; exemplo sem usuário autenticado.","Reads the session in database mode; unauthenticated example."],source:m("Code/marketplace_services_nextjs/src/app/api/auth/session/route.ts")},
 {method:"POST",path:"/api/requests/{id}/booking",auth:["Sessão CUSTOMER e Origin válido","CUSTOMER session and valid Origin"],request:"POST /api/requests/{id}/booking\nContent-Type: application/json\nCookie: <session>\nOrigin: <app-origin>",response:"201 Created\n{ request: ... }",desc:["Resposta parcial: exige entrada validada por bookingSchema e transação de agenda. Não envia requisição.","Partial response: requires bookingSchema validation and a scheduling transaction. No request is sent."],source:m("Code/marketplace_services_nextjs/src/app/api/requests/[id]/booking/route.ts")}
 ]
 }
};

technical["face-recognition"]={
  "repo": "https://github.com/pethersonzada/face-recognition-desktop",
  "languages": [
    "Python",
    "JavaScript",
    "SQL"
  ],
  "infra": [
    [
      "Landing page",
      "Next.js · Vercel",
      "Site e formulário comercial, sem biometria. Divulgação separada da operação local.",
      "Website and commercial form, no biometrics. Commercial site separated from local operations.",
      "https://github.com/pethersonzada/face-recognition-frontend/blob/97e7a5ec148d73e0ff78692d9187694d8d1b4271/README.md"
    ],
    [
      "Desktop",
      "Python · Tkinter",
      "Presença manual e comparação experimental. Consulta apenas GET /health.",
      "Manual attendance and experimental comparison. Calls GET /health only.",
      "https://github.com/pethersonzada/face-recognition-desktop/blob/1759b723680e2946f8f7ec94f1360de95dc332df/face_capture/cloud.py"
    ],
    [
      "API REST",
      "FastAPI · Render",
      "Valida contatos e consentimento. Não recebe presença ou biometria.",
      "Validates commercial inquiries and consent. Receives neither attendance nor biometrics.",
      "https://github.com/pethersonzada/face-recognition-backend/blob/6a78d5a4fdf9c9eed7d2357349396c5b621510cd/app.py"
    ],
    [
      "SQLite",
      "Local · offline",
      "Cadastros, descritores e presença. Sem criptografia própria ou sincronização.",
      "Enrollment, descriptors and attendance. No application encryption or synchronization.",
      "https://github.com/pethersonzada/face-recognition-desktop/blob/1759b723680e2946f8f7ec94f1360de95dc332df/face_capture/storage.py"
    ],
    [
      "PostgreSQL 17",
      "Neon",
      "Solicitações comerciais. Organizações e terminais reservados para integração futura.",
      "Commercial inquiries. Organization and terminal tables reserved for future integration.",
      "https://github.com/pethersonzada/face-recognition-backend/blob/6a78d5a4fdf9c9eed7d2357349396c5b621510cd/schema.sql"
    ],
    [
      "GitHub Actions",
      "CI · PyInstaller",
      "Validação e distribuição Windows x64 aprovadas.",
      "Windows x64 validation and distribution passed.",
      "https://github.com/pethersonzada/face-recognition-desktop/actions/runs/46262116851"
    ]
  ],
  "edges": [
    [
      0,
      2
    ],
    [
      1,
      2
    ],
    [
      1,
      3
    ],
    [
      2,
      4
    ],
    [
      5,
      1
    ]
  ],
  "api": [
    {
      "method": "GET",
      "path": "/health",
      "auth": [
        "Público",
        "Public"
      ],
      "request": "GET /health",
      "response": "200 OK\n{\"status\":\"ok\"}",
      "desc": [
        "Consulta SELECT 1; retorna 503 se o banco estiver indisponível.",
        "Runs SELECT 1; returns 503 if the database is unavailable."
      ],
      "source": "https://github.com/pethersonzada/face-recognition-backend/blob/6a78d5a4fdf9c9eed7d2357349396c5b621510cd/app.py"
    },
    {
      "method": "POST",
      "path": "/v1/demo-requests",
      "auth": [
        "Origem autorizada e consentimentos explícitos",
        "Allowed origin and explicit consent flags"
      ],
      "request": "POST /v1/demo-requests\nContent-Type: application/json\nOrigin: <allowed-origin>\n\n{\"name\":\"Example User\",\"email\":\"demo@example.invalid\",\"organization\":\"Example\",\"message\":\"\",\"consent\":true,\"international_consent\":true,\"privacy_version\":\"2026-11-v2\",\"purpose\":\"demo\",\"website\":\"\"}",
      "response": "202 Accepted\n{\"status\":\"received\"}",
      "desc": [
        "Exemplo sintético sem envio. Pode retornar 422, 403, 429 ou 503.",
        "Synthetic example without submission. May return 422, 403, 429 or 503."
      ],
      "source": "https://github.com/pethersonzada/face-recognition-backend/blob/6a78d5a4fdf9c9eed7d2357349396c5b621510cd/app.py"
    }
  ]
};
