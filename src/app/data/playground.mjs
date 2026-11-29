// @ts-check
/** @typedef {{id:string,method:string,path:string,kind:"query"|"json",auth:boolean,input:Record<string,unknown>,statuses:number[],source:string}} Endpoint */
const b="https://github.com/pethersonzada/bevans-backend/blob/f5faea25140a3e0ae00ae5b6b4a217122d37f9ee/";
const h="https://github.com/pethersonzada/helpdesk-ti/blob/005c74c72ff3714430e68d7562110074810abd75/";
/** @type {Record<string,Endpoint[]>} */
export const endpoints={
 bevans:[
 {id:"health",method:"GET",path:"/health",kind:"query",auth:false,input:{},statuses:[200],source:b+"src/main/java/com/bevans/controller/HealthController.java"},
 {id:"login",method:"POST",path:"/auth/login",kind:"json",auth:true,input:{email:"pessoa@example.invalid"},statuses:[200,401,403,404],source:b+"src/main/java/com/bevans/service/AutenticacaoPerfilService.java"},
 {id:"catalog",method:"GET",path:"/rotas-publicas/catalogo",kind:"query",auth:true,input:{pagina:0,tamanho:20},statuses:[200,401],source:b+"src/main/java/com/bevans/controller/CatalogoController.java"},
 {id:"attendance",method:"POST",path:"/rota/confirmar",kind:"query",auth:true,input:{usuarioId:1,turmaId:2,status:"LIMPAR"},statuses:[200,400,401,403,404],source:b+"src/main/java/com/bevans/controller/RotaController.java"},
 {id:"capacity",method:"GET",path:"/turmas/{id}/vagas",kind:"query",auth:true,input:{id:2},statuses:[200,401,403],source:b+"src/main/java/com/bevans/dto/VagasTurmaDTO.java"}],
 "helpdesk-ti":[{id:"service-health",method:"GET",path:"/saude",kind:"query",auth:false,input:{},statuses:[200],source:h+"tests-integracao/test_fluxo.py"},{id:"ticket",method:"POST",path:"/chamados",kind:"json",auth:true,input:{titulo:"Solicitação sem equipamento",descricao:"Exemplo local de contrato.",prioridade:"baixa"},statuses:[201,401,404,422,503],source:h+"tests-integracao/test_fluxo.py"}]
};
/** @param {string} raw */
export function parseInput(raw){const value=JSON.parse(raw);if(!value||typeof value!=="object"||Array.isArray(value))throw Error("JSON object required");return value;}
/** @param {Endpoint} e @param {Record<string,any>} values */
export function requestFor(e,values){const params={...values};let path=e.path;if(path.includes("{id}")){path=path.replace("{id}",encodeURIComponent(String(params.id??"")));delete params.id;}if(e.kind==="query"){const query=new URLSearchParams();for(const [key,value] of Object.entries(params)){if(value!==null&&value!==undefined)query.set(key,String(value));}if(query.size)path+="?"+query;}return {path,headers:{Accept:"application/json",...(e.auth?{Authorization:"Bearer <token-de-teste>"}:{}),...(e.kind==="json"?{"Content-Type":"application/json"}:{})},body:e.kind==="json"?JSON.stringify(values):null};}
/** @param {string} value */
const quote=value=>"'"+value.replace(/'/g,"'\\''")+"'";
/** @param {Endpoint} e @param {Record<string,any>} input */
export function curlFor(e,input){const r=requestFor(e,input);return ["curl -X "+e.method+" "+quote("https://api.example.invalid"+r.path),...Object.entries(r.headers).map(([k,v])=>"-H "+quote(k+": "+v)),...(r.body?["--data "+quote(r.body)]:[])].join(" ");}
/** @param {Endpoint} e @param {Record<string,any>} v @param {number} scenario */
export function simulate(e,v,scenario){
 let status=e.statuses.includes(scenario)?scenario:e.statuses[0];
 /** @type {unknown} */ let body;let partial=false;
 if(status<300&&e.id==="attendance"&&(!Number.isSafeInteger(v.usuarioId)||!Number.isSafeInteger(v.turmaId)||!["IDA","VOLTA","AMBOS","NAO_VOU","LIMPAR"].includes(String(v.status??"").trim().toUpperCase()))){status=400;body={mensagem:"Status inválido ou parâmetros obrigatórios ausentes (simulação parcial)."};partial=true;}
 if(status<300&&e.id==="ticket"&&(!v.titulo||!v.descricao||!["baixa","media","alta","critica"].includes(v.prioridade))){status=422;body={detail:"Campos obrigatórios ou prioridade inválida (simulação parcial)."};partial=true;}
 if(body===undefined){
 if(status>=400){const messages={400:"Status inválido.",401:"Unauthorized",403:"Acesso negado",404:"Perfil ou recurso não encontrado",422:"Validation error",503:"Inventário indisponível"};body=e.id==="ticket"?{detail:messages[status]}:{status,mensagem:messages[status]};partial=true;}
 else switch(e.id){case "health":body="OK";break;case "attendance":body="SUCESSO";break;case "login":body={id:"1",tipo:"PASSAGEIRO",nome:"Pessoa de exemplo",endereco:""};break;case "catalog":body={itens:[],total:0,pagina:v.pagina??0,tamanho:v.tamanho??20,totalPaginas:0};partial=true;break;case "capacity":body={capacidade:4,ocupados:1,disponiveis:3,configurada:true};break;case "service-health":body={servicos:{usuarios:"ok",inventario:"ok",chamados:"ok"}};partial=true;break;case "ticket":body={id:1};partial=true;break;}
 }
 return {status,body,partial,headers:{"Content-Type":typeof body==="string"?"text/plain":"application/json"},simulatedMs:status===503?120:45};
}
