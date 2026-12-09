"use client";
import {useState} from "react";
import SystemBoard from "./SystemBoard";
const text=(en,pt,eng)=>en?eng:pt;
function Action({children,...props}){return <button className="system-action" type="button" {...props}>{children}</button>;}
function Intro({title,children}){return <><h2 id="lab-title">{title}</h2><p>{children}</p></>;}
function Bevans({en}){
 const [state,setState]=useState(0);
 const steps=[
  {label:text(en,"Validar identidade","Validate identity"),flow:[0,1,2],detail:text(en,"O aplicativo apresenta o token Firebase. Spring Boot valida identidade e autorização.","The app presents its Firebase token. Spring Boot validates identity and access.")},
  {label:text(en,"Confirmar presença","Confirm attendance"),flow:[0,2,3],detail:text(en,"Ida e volta ficam vinculadas à data e ao sentido; presença é persistida separadamente da execução.","Outbound and return attendance are tied to date and direction, separately from trip execution.")},
  {label:text(en,"Iniciar viagem","Start trip"),flow:[0,2,3],detail:text(en,"A API registra uma execução com as paradas previstas, sem confundir a turma com a viagem.","The API records an execution with planned stops, distinct from the group.")},
  {label:text(en,"Atualizar localização","Update location"),flow:[0,2,3,4,5],detail:text(en,"Clientes consultam a posição registrada; mapas e direções são exibidos pelo Mapbox. GPS em campo ainda pendente.","Clients query the recorded position; Mapbox provides maps and directions. GPS field acceptance is pending.")}
 ];
 const nodes=[
  {label:"Android",status:state>0?text(en,"Identificado","Identified"):text(en,"Sem sessão","No session")},
  {label:"Firebase",status:state>0?text(en,"Token válido","Valid token"):text(en,"Aguardando","Waiting")},
  {label:"Spring Boot",status:state>0?text(en,"Autorizado","Authorized"):text(en,"Protegido","Protected")},
  {label:"PostgreSQL",status:state>=3?text(en,"Viagem ativa","Trip active"):state>=2?text(en,"Presença salva","Attendance saved"):text(en,"Sem execução","No execution")},
  {label:"Mapbox",status:state>=4?text(en,"Mapa atualizado","Map updated"):text(en,"Aguardando viagem","Waiting for trip")},
  {label:"Web",status:state>=4?text(en,"Consulta posição","Queries position"):text(en,"Cliente separado","Separate client")}
 ];
 return <>
  <Intro title={text(en,"Da presença à viagem","From attendance to trip")}>{text(en,"Simulação conceitual, sem chamadas à API ou dados reais. Execute as operações para acompanhar o estado dos componentes.","Conceptual simulation with no API calls or real data. Perform operations to follow component state.")}</Intro>
  <SystemBoard label={text(en,"Fluxo BeVans","BeVans flow")} nodes={nodes} positions={[[0,0],[1,0],[1,1],[1,2],[0,2],[2,0]]} edges={[[0,1],[1,2],[0,2],[2,3],[0,4],[5,2]]} active={state?steps[state-1].flow:[]}/>
  <div className="system-actions">{steps.map((s,i)=><Action key={i} disabled={i!==state} onClick={()=>setState(i+1)}>{s.label}</Action>)}<button type="button" className="system-reset" onClick={()=>setState(0)} disabled={!state}>{text(en,"Reiniciar","Reset")}</button></div>
  <div className="system-detail" role="status" aria-atomic="true"><h3>{state?steps[state-1].label:text(en,"Aguardando identidade","Awaiting identity")}</h3><p>{state?steps[state-1].detail:text(en,"A autorização no backend precede alterações de dados.","Server-side authorization precedes data changes.")}</p></div>
 </>;
}
function Helpdesk({en}){
 const [available,setAvailable]=useState(true),[operation,setOperation]=useState("linked");
 const failed=!available&&operation==="linked";
 const nodes=[{label:text(en,"Interface","Interface"),status:"HTTP"},{label:"Gateway",status:text(en,"Disponível","Available")},{label:text(en,"Usuários","Users"),status:text(en,"Disponível","Available")},{label:text(en,"Inventário","Inventory"),status:available?text(en,"Disponível","Available"):text(en,"Indisponível","Unavailable")},{label:text(en,"Chamados","Tickets"),status:text(en,"Disponível","Available")}];
 return <>
  <Intro title={text(en,"Falha isolada, serviço contínuo","Isolated failure, continuous service")}>{text(en,"Simulação conceitual dos testes de integração. Alterne a disponibilidade do Inventário e escolha uma operação.","Conceptual simulation of integration tests. Toggle Inventory availability and select an operation.")}</Intro>
  <div className="system-actions"><Action aria-pressed={!available} onClick={()=>setAvailable(v=>!v)}>{available?text(en,"Inventário indisponível","Inventory unavailable"):text(en,"Restaurar Inventário","Restore Inventory")}</Action></div>
  <SystemBoard label={text(en,"Disponibilidade dos serviços","Service availability")} nodes={nodes} positions={[[1,0],[1,1],[0,2],[1,2],[2,2]]} edges={[[0,1],[1,2],[1,3],[1,4],[4,3]]} active={operation==="linked"?[0,1,3,4]:[0,1,4]} blocked={available?[]:[3]}/>
  <div className="system-actions" role="group" aria-label={text(en,"Operação","Operation")}><Action aria-pressed={operation==="linked"} onClick={()=>setOperation("linked")}>{text(en,"Chamado com equipamento","Equipment-linked ticket")}</Action><Action aria-pressed={operation==="independent"} onClick={()=>setOperation("independent")}>{text(en,"Operação independente","Independent operation")}</Action><Action aria-pressed={operation==="list"} onClick={()=>setOperation("list")}>{text(en,"Listar chamados","List tickets")}</Action></div>
  <div className="system-detail" role="status" aria-atomic="true"><h3 className={failed?"system-failure":""}>{failed?"HTTP 503":text(en,"Operação disponível","Operation available")}</h3><p>{failed?text(en,"Chamados com equipamento dependem do Inventário; a falha retorna indisponibilidade sem interromper os outros serviços.","Equipment-linked tickets depend on Inventory; failure returns unavailable without interrupting other services."):operation==="linked"?text(en,"Chamados consulta Inventário antes de registrar o vínculo com equipamento.","Tickets checks Inventory before recording the equipment link."):text(en,"Listar chamados e abrir um chamado sem equipamento permanecem possíveis.","Listing tickets and opening a ticket without equipment remain possible.")}</p></div>
 </>;
}
function Marketplace({en}){
 const [state,setState]=useState(0);
 const labels=[text(en,"Selecionar prestador","Select provider"),text(en,"Enviar solicitação","Send request"),text(en,"Reservar horário","Book time"),text(en,"Confirmar","Confirm")];
 const nodes=[{label:text(en,"Catálogo","Catalog"),status:state?text(en,"Prestador selecionado","Provider selected"):text(en,"Explorar","Browse")},{label:text(en,"Solicitação","Request"),status:state>=2?text(en,"Enviada","Sent"):text(en,"Pendente","Pending")},{label:text(en,"Agenda","Booking"),status:state>=3?text(en,"Horário reservado","Time booked"):text(en,"Pendente","Pending")},{label:text(en,"Confirmação","Confirmation"),status:state===4?text(en,"Concluída","Completed"):text(en,"Pendente","Pending")}];
 const description=[text(en,"Escolha um prestador fictício no catálogo.","Choose an illustrative provider from the catalog."),text(en,"Prestador selecionado; a solicitação define o serviço.","Provider selected; the request defines the service."),text(en,"Solicitação ilustrativa enviada; a agenda verifica sobreposição.","Illustrative request sent; bookings check for overlap."),text(en,"Horário reservado no fluxo conceitual. No modo database, uma transação protege a reserva.","Time booked in the conceptual flow. In database mode, a transaction protects the booking."),text(en,"Confirmação conceitual concluída, sem cobrança ou transação financeira.","Conceptual confirmation completed without a charge or financial transaction.")];
 return <>
  <Intro title={text(en,"Da descoberta à reserva","From discovery to booking")}>{text(en,"Fluxo conceitual de contratação. O modo demo não realiza pagamentos reais; o modo database possui solicitações e reservas persistentes.","Conceptual hiring flow. Demo mode has no real payments; database mode has persistent requests and bookings.")}</Intro>
  <SystemBoard label={text(en,"Fluxo de contratação","Hiring flow")} nodes={nodes} positions={[[1,0],[1,1],[1,2],[1,3]]} edges={[[0,1],[1,2],[2,3]]} active={Array.from({length:state},(_,i)=>i)}/>
  <div className="system-actions">{labels.map((label,i)=><Action key={i} disabled={i!==state} onClick={()=>setState(i+1)}>{label}</Action>)}<button className="system-reset" type="button" disabled={!state} onClick={()=>setState(0)}>{text(en,"Reiniciar","Reset")}</button></div>
  <div className="system-detail" role="status" aria-atomic="true"><h3>{state?labels[state-1]:text(en,"Catálogo demonstrativo","Demo catalog")}</h3><p>{description[state]}</p></div>
  <details className="system-scope"><summary>{text(en,"Limites do checkout demonstrativo","Demo checkout scope")}</summary><p>{text(en,"O método simulado deve ser conhecido; totais são calculados em centavos inteiros. Não há campos de cartão, coleta de dados financeiros ou cobrança.","The simulated method must be known; totals use integer cents. There are no card fields, financial data collection or charges.")}</p></details>
 </>;
}
export default function EngineeringLab({slug,en=false}){
 const Component={bevans:Bevans,"helpdesk-ti":Helpdesk,"marketplace-de-servicos":Marketplace}[slug];
 if(!Component)return null;
 return <section id="laboratorio" className="engineering-lab editorial-system" aria-labelledby="lab-title"><Component en={en}/></section>;
}
