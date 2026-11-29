// Diagrams describe implemented or documented flows, not measured performance.
export const architecture = {
 bevans: {
  nodes:[
   ["Android / Web","React Native · Expo · Next.js","Clientes separados consomem a mesma API.","Separate clients consume the same API.","Compartilhar o backend reduz duplicação de regras; interfaces continuam específicas por plataforma.","Sharing the backend reduces duplicated business rules; interfaces remain platform-specific."],
   ["Firebase","Authentication","O cliente obtém um token de identidade.","The client obtains an identity token.","Delegar autenticação não substitui autorização no backend.","Delegating authentication does not replace server-side authorization."],
   ["Spring Boot","Java · REST","Valida o token e aplica regras de acesso e viagem.","Validates tokens and enforces access and trip rules.","Separar turma, presença e execução permite novas viagens no mesmo dia.","Separating groups, attendance and trip execution allows multiple trips on one day."],
   ["PostgreSQL","SQL","Persiste turmas, presenças e execuções.","Persists groups, attendance and trip executions.","O modelo relacional mantém os vínculos explícitos; teste de campo de GPS continua pendente.","The relational model makes relationships explicit; GPS field testing is still pending."],
  ], edges:[[0,1],[0,2],[1,2],[2,3]],
 },
 "helpdesk-ti":{
  nodes:[
   ["Interface","HTTP","A interface preserva os caminhos existentes.","The interface preserves existing paths.","Migrar o backend sem trocar a interface reduz impacto no usuário.","Migrating the backend without replacing the UI reduces user disruption."],
   ["Gateway","FastAPI","Encaminha requisições ao serviço responsável.","Routes requests to the appropriate service.","O gateway centraliza roteamento; é uma dependência compartilhada.","The gateway centralizes routing; it is a shared dependency."],
   ["Usuários / Users","SQLite · JWT","Serviço de usuários e autorização.","User service and authorization.","Mudanças de perfil podem depender da expiração do token.","Role changes may depend on token expiry."],
   ["Inventário / Inventory","SQLite · HTTP","Gerencia equipamentos e é consultado quando necessário.","Manages equipment and is queried when needed.","Chamados vinculados a equipamentos retornam HTTP 503 quando o serviço cai.","Equipment-linked tickets return HTTP 503 if the service is unavailable."],
   ["Chamados / Tickets","SQLite · FastAPI","Gerencia chamados em banco próprio.","Manages tickets in its own database.","Operações sem equipamento continuam funcionando durante a falha de Inventário.","Operations without equipment continue working during an Inventory outage."],
  ],edges:[[0,1],[1,2],[1,3],[1,4],[4,3]]
 },
 "marketplace-de-servicos":{
 nodes:[
 ["Catálogo / Catalog","Next.js · React","Modo demo usa dados locais; modo database consulta PostgreSQL.","Demo mode uses local data; database mode queries PostgreSQL.","Separação explícita evita confundir demo com produção.","Explicit separation avoids confusing demo with production."],
 ["API / Session","Route Handlers · Zod","Sessão revogável e autorização por papel protegem operações.","Revocable sessions and role authorization protect operations.","Validação e autorização ficam no servidor.","Validation and authorization live on the server."],
 ["Domínio / Domain","Prisma · StatusEvent","Solicitações, orçamentos e estados persistidos; transições auditáveis.","Persisted requests, quotes and states; auditable transitions.","Histórico registra autor e data da mudança.","History records actor and timestamp."],
 ["Agenda / Booking","PostgreSQL · GiST","Transação e restrição de exclusão evitam reservas sobrepostas.","Transaction and exclusion constraint prevent overlapping bookings.","Banco hospedado não confirmado; pagamentos reais fora do escopo.","Hosted database not confirmed; real payments out of scope."]
 ],edges:[[0,1],[1,2],[2,3]]
 }
};

architecture["face-recognition"]={
  "nodes": [
    [
      "Landing page",
      "Next.js · Vercel",
      "Site e formulário comercial, sem biometria.",
      "Website and commercial form, no biometrics.",
      "Divulgação separada da operação local.",
      "Commercial site separated from local operations."
    ],
    [
      "Desktop",
      "Python · Tkinter",
      "Presença manual e comparação experimental.",
      "Manual attendance and experimental comparison.",
      "Consulta apenas GET /health.",
      "Calls GET /health only."
    ],
    [
      "API REST",
      "FastAPI · Render",
      "Valida contatos e consentimento.",
      "Validates commercial inquiries and consent.",
      "Não recebe presença ou biometria.",
      "Receives neither attendance nor biometrics."
    ],
    [
      "SQLite",
      "Local · offline",
      "Cadastros, descritores e presença.",
      "Enrollment, descriptors and attendance.",
      "Sem criptografia própria ou sincronização.",
      "No application encryption or synchronization."
    ],
    [
      "PostgreSQL 17",
      "Neon",
      "Solicitações comerciais.",
      "Commercial inquiries.",
      "Organizações e terminais reservados para integração futura.",
      "Organization and terminal tables reserved for future integration."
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
    ]
  ]
};
