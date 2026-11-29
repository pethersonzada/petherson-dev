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
   ["Catálogo / Catalog","Next.js · React","Categorias e perfis organizam a navegação; os itens de demonstração compartilham uma fonte de dados.","Categories and profiles organize navigation; demo items share a data source.","Componentes por etapa facilitam evolução da interface.","Components per step make the interface easier to evolve."],
   ["Checkout","React state","O meio de pagamento selecionado fica no estado local.","The selected payment method lives in local state.","Estado local resolve o protótipo; não persiste transações.","Local state suits the prototype; it does not persist transactions."],
   ["Validação / Validation","Form","Métodos de pagamento conhecidos e rascunhos são validados; o checkout não coleta cartão.","Known payment methods and drafts are validated; checkout does not collect card details.","Validação de interface não substitui validação de servidor.","UI validation does not replace server-side validation."],
   ["Confirmação / Confirmation","Next.js navigation","A conclusão leva à tela de confirmação.","Completion navigates to a confirmation screen.","Pagamento, cobrança e conciliação estão fora do escopo.","Payment processing, charging and reconciliation are out of scope."],
  ],edges:[[0,1],[1,2],[2,3]]
 }
};
