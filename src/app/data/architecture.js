// Diagrams describe implemented or documented flows, not measured performance.
export const architecture = {
 bevans: {
  nodes:[
   ["Android","React Native · Expo","Cliente móvel dos fluxos operacionais; obtém identidade e consulta a API.","Mobile client for operational flows; obtains identity and calls the API.","O aplicativo e a web compartilham o backend, mas não têm equivalência funcional completa.","Mobile and web share the backend but do not have complete feature parity."],
   ["Firebase","Authentication","O cliente obtém um token de identidade.","The client obtains an identity token.","Delegar autenticação não substitui autorização no backend.","Delegating authentication does not replace server-side authorization."],
   ["Spring Boot","Java · REST","Valida o token e aplica regras de acesso e viagem.","Validates tokens and enforces access and trip rules.","Separar turma, presença e execução permite novas viagens no mesmo dia.","Separating groups, attendance and trip execution allows multiple trips on one day."],
   ["PostgreSQL","SQL","Persiste turmas, presenças e execuções.","Persists groups, attendance and trip executions.","O modelo relacional mantém os vínculos explícitos; teste de campo de GPS continua pendente.","The relational model makes relationships explicit; GPS field testing is still pending."],
   ["Mapbox","Mapas · localização","O cliente usa mapas e direções; a posição de viagem é consultada na API.","The client uses maps and directions; trip position is queried through the API.","GPS em campo permanece pendente de homologação.","GPS field acceptance remains pending."],
   ["Web","Next.js · JavaScript","O cliente web usa Firebase e endpoints do backend; cadastro público fechado.","The web client uses Firebase and backend endpoints; public registration is closed.","A interface web não reproduz todos os fluxos Android.","The web interface does not reproduce all Android flows."]
  ], edges:[[0,1],[0,2],[1,2],[2,3],[0,4],[5,1],[5,2]],
 },
 devproof:{
  nodes:[
   ["GitHub","REST API","Importa dados de repositórios públicos no servidor.","Imports public repository data on the server.","Cache curto e limites por instância reduzem chamadas; limites distribuídos ainda precisam ser validados.","Short caching and per-instance limits reduce calls; distributed limits still need validation."],
   ["Motor / Engine","TypeScript","Identifica sinais técnicos com regras determinísticas e referências ao commit analisado.","Identifies technical signals using deterministic rules and references to the analyzed commit.","A análise não executa código externo nem atribui autoria exclusiva ou senioridade.","Analysis neither executes external code nor assigns exclusive authorship or seniority."],
   ["Editor","Next.js · React","Permite revisar, editar, salvar localmente e imprimir o currículo.","Allows reviewing, editing, saving locally and printing the résumé.","O currículo permanece na aba por padrão; salvamento e backup são explícitos.","The résumé remains in the tab by default; saving and backup are explicit."]
  ],edges:[[0,1],[1,2]]
 },
 "rm-control":{
  nodes:[
   ["Painel / UI","React","Apresenta ocorrências logísticas, chamados, planilhas e conferências.","Presents logistics incidents, tickets, spreadsheets and checks.","O painel depende da API para aplicar as regras de acesso.","The dashboard relies on the API to enforce access rules."],
   ["API REST","FastAPI · Firebase","Valida identidade, vínculo e permissões por organização e loja.","Validates identity, membership and permissions by organization and store.","Autenticação não substitui a verificação de autorização no servidor.","Authentication does not replace server-side authorization checks."],
   ["Banco / DB","PostgreSQL","Persiste os dados de gestão operacional.","Stores operational management data.","O CI verifica a integração com um banco descartável.","CI verifies integration using a disposable database."]
  ],edges:[[0,1],[1,2]]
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
