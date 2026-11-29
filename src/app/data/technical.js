const root="https://github.com/pethersonzada/";
const source=(repo,sha,path)=>root+repo+"/blob/"+sha+"/"+path;
const b=(path)=>source("bevans-backend","f5faea25140a3e0ae00ae5b6b4a217122d37f9ee",path);
const h=(path)=>source("helpdesk-ti","005c74c72ff3714430e68d7562110074810abd75",path);
const w=(path)=>source("bevans-webapp","db59047e026dfad895406070f3c7ee8c9ebb9d45",path);
const m=(path)=>source("marketplace-services","bfc143361c07931dbf7e0894f4d1af127d9679b4",path);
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
  repo:root+"marketplace-services",languages:["JavaScript","CSS"],infra:[
   ["GitHub Actions","CI · Node.js","npm ci, ESLint, cinco testes unitários e build Next.js; execução de referência aprovada.","npm ci, ESLint, five unit tests and Next.js build; reference run passed.",m(".github/workflows/marketplace.yml")],
   ["Next.js","React","Interface e navegação do protótipo.","Prototype interface and navigation.",m("Code/marketplace_services_nextjs/README.md")],
   ["Vercel","Web","Endereço público documentado; implantação não faz parte do workflow de qualidade.","Documented public URL; deployment is not part of the quality workflow.",m("README.md")],
   ["Checkout","React state · demo.mjs","Dados de demonstração compartilhados, total em centavos e escolha de método sem campos de cartão; sem backend persistente.","Shared demo data, integer-cent totals and method selection without card fields; no persistent backend.",m("Code/marketplace_services_nextjs/src/lib/demo.mjs")]
  ],edges:[[0,1],[1,2],[2,3]],api:[]
 }
};
