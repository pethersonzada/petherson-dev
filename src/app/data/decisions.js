// Retrospective ADRs: the implemented choice is documented; alternatives are analytical comparisons, not claimed historical deliberations.
const b="https://github.com/pethersonzada/bevans-backend/blob/f5faea25140a3e0ae00ae5b6b4a217122d37f9ee/";
const f="https://github.com/pethersonzada/bevans-frontend/blob/main/";
const h="https://github.com/pethersonzada/helpdesk-ti/blob/005c74c72ff3714430e68d7562110074810abd75/";
const m="https://github.com/pethersonzada/marketplace-services/blob/dd648ad7d006b54832604979b69a86b2b92442d8/";
export const decisions={
 bevans:[
 {id:"ADR-01",title:["Spring Boot e PostgreSQL","Spring Boot and PostgreSQL"],context:["Presença, capacidade, vínculos e viagens exigem regras consistentes e persistência relacional.","Attendance, capacity, memberships and trips require consistent rules and relational persistence."],options:["API Java e banco relacional versus backend gerenciado/documental. Comparação retrospectiva, não seleção histórica comprovada.","Java API and relational database versus a managed document backend. Retrospective comparison, not a verified historical shortlist."],decision:["Spring Boot aplica autorização e regras de domínio; PostgreSQL persiste os dados.","Spring Boot enforces authorization and domain rules; PostgreSQL persists data."],cost:["Controle de transações e integridade; custo de migrações, operação e manutenção.","Transaction and integrity control; migration, operations and maintenance overhead."],source:b+"README.md"},
 {id:"ADR-02",title:["Expo Development Build","Expo development build"],context:["O Mapbox usa módulos nativos que não funcionam no Expo Go.","Mapbox uses native modules unavailable in Expo Go."],options:["Expo Go versus development build com código nativo.","Expo Go versus a development build with native code."],decision:["Usar development build para testar mapas e navegação.","Use a development build to test maps and navigation."],cost:["Acesso a módulos nativos; exige toolchain e build por plataforma.","Native module support; requires platform toolchains and builds."],source:f+"README.md"},
 {id:"ADR-03",title:["Identidade e autorização","Identity and authorization"],context:["Aplicativo e web precisam identificar o usuário e restringir recursos de terceiros.","Mobile and web need to identify users and restrict access to others' resources."],options:["Validação somente no cliente versus validação central no servidor.","Client-only validation versus central server enforcement."],decision:["Firebase autentica; API valida token e aplica regras de acesso.","Firebase authenticates; the API verifies tokens and enforces access rules."],cost:["Separação de identidade e domínio; dependência do provedor e configuração de credenciais.","Identity/domain separation; provider dependency and credential configuration."],source:b+"docs/openapi-api.md"}],
 "helpdesk-ti":[
 {id:"ADR-01",title:["Banco por serviço","Database per service"],context:["Separar o monólito sem compartilhar persistência entre serviços.","Split the monolith without sharing service persistence."],options:["Banco compartilhado versus volumes SQLite independentes.","Shared database versus independent SQLite volumes."],decision:["Cada serviço possui banco próprio e referências lógicas.","Each service owns its database and uses logical references."],cost:["Isolamento; consultas cruzadas e consistência exigem integração.","Isolation; cross-service queries and consistency require integration."],source:h+"README.md"},
 {id:"ADR-02",title:["Falha parcial","Partial failure"],context:["Chamados com equipamento dependem do Inventário.","Equipment-linked tickets depend on Inventory."],options:["Falhar toda a operação do sistema versus limitar falhas às dependências.","Fail the entire system versus isolate failures to dependencies."],decision:["HTTP síncrono com timeout e 503 apenas na operação dependente.","Synchronous HTTP with timeouts and 503 only for dependent operations."],cost:["Operações independentes continuam; dependências síncronas mantêm acoplamento temporal.","Independent operations continue; synchronous calls retain temporal coupling."],source:h+"tests-integracao/test_falha.py"}],
 "marketplace-de-servicos":[
 {id:"ADR-01",title:["Estados auditáveis","Audited states"],context:["Aceite de orçamento e transições exigem consistência.","Quote acceptance and transitions require consistency."],options:["Estado local versus máquina de estados persistente.","Local state versus a persistent state machine."],decision:["StatusEvent registra transições; índice parcial garante um aceite.","StatusEvent records transitions; partial unique index ensures one acceptance."],cost:["Rastreabilidade; exige transações, migrations e testes de autorização.","Traceability; requires transactions, migrations and authorization tests."],source:m+"Code/marketplace_services_nextjs/prisma/schema.prisma"},
 {id:"ADR-02",title:["Concorrência na agenda","Booking concurrency"],context:["Requisições simultâneas podem reservar horários conflitantes.","Concurrent requests may book conflicting slots."],options:["Verificação na aplicação versus garantia adicional no banco.","Application check versus an additional database guarantee."],decision:["Transação e exclusão GiST por prestador e intervalo ativo.","Transaction and GiST exclusion by provider and active time range."],cost:["Protege integridade; exige PostgreSQL e migrations específicas.","Protects integrity; requires PostgreSQL and specific migrations."],source:m+"Code/marketplace_services_nextjs/prisma/migrations/20261129000000_initial/migration.sql"}]
};

decisions["face-recognition"]=[
  {
    "id": "ADR-01",
    "title": [
      "SQLite como fonte local",
      "SQLite as local source"
    ],
    "context": [
      "Presença precisa continuar offline.",
      "Attendance must continue offline."
    ],
    "options": [
      "Banco local versus API remota.",
      "Local store versus remote API."
    ],
    "decision": [
      "SQLite com transações e cooldown persistido.",
      "SQLite with transactions and persistent cooldown."
    ],
    "cost": [
      "Independência de rede; sem sincronização ou criptografia própria.",
      "Network independence; no synchronization or application encryption."
    ],
    "source": "https://github.com/pethersonzada/face-recognition-desktop/blob/1759b723680e2946f8f7ec94f1360de95dc332df/face_capture/storage.py"
  },
  {
    "id": "ADR-02",
    "title": [
      "Isolamento da biometria",
      "Biometric isolation"
    ],
    "context": [
      "Contato comercial e presença têm finalidades distintas.",
      "Commercial inquiries and attendance have different purposes."
    ],
    "options": [
      "API unificada versus domínios separados.",
      "Unified API versus separate domains."
    ],
    "decision": [
      "API recebe contatos; biometria e presença ficam locais.",
      "API receives inquiries; biometrics and attendance remain local."
    ],
    "cost": [
      "Menor exposição; proteção local e retenção continuam necessárias.",
      "Reduced exposure; local protection and retention remain necessary."
    ],
    "source": "https://github.com/pethersonzada/face-recognition-backend/blob/6a78d5a4fdf9c9eed7d2357349396c5b621510cd/app.py"
  },
  {
    "id": "ADR-03",
    "title": [
      "LBPH no Windows",
      "LBPH on Windows"
    ],
    "context": [
      "Pacote portátil exige dependências nativas.",
      "Portable package requires native dependencies."
    ],
    "options": [
      "LBPH empacotado versus dlib opcional.",
      "Packaged LBPH versus optional dlib."
    ],
    "decision": [
      "Distribuir LBPH; dlib exige instalação separada.",
      "Ship LBPH; dlib requires separate installation."
    ],
    "cost": [
      "Instalação mais simples; sem benchmark de precisão.",
      "Simpler installation; no accuracy benchmark."
    ],
    "source": "https://github.com/pethersonzada/face-recognition-desktop/blob/1759b723680e2946f8f7ec94f1360de95dc332df/README.md"
  }
];
