"use client";
import { useState } from "react";

const scenarios = {
  bevans: {
    title: "Da presença à viagem",
    intro: "Explore o fluxo conceitual da aplicação. Os exemplos ilustram o modelo documentado, sem chamadas à API.",
    steps: [
      {label:"Identidade", technology:"Firebase → Spring Boot", detail:"O cliente envia seu token. A API valida a identidade e aplica as regras de acesso antes de alterar os dados."},
      {label:"Presença",technology:"Aplicativo → API",detail:"O passageiro informa ida, volta ou ambos. A presença é vinculada à data e ao sentido da viagem."},
      {label:"Execução",technology:"Spring Boot → PostgreSQL",detail:"O motorista abre uma execução da viagem com as paradas previstas. Turma, presença e execução são entidades separadas."},
      {label:"Localização",technology:"API → Clientes",detail:"Os clientes consultam a posição da viagem e distinguem uma posição atualizada de um registro antigo. GPS em campo ainda precisa ser validado."}
    ],
  },
  "helpdesk-ti": {
    title:"Como o sistema reage a uma falha",
    intro:"Simulação didática baseada no comportamento documentado e nos testes de integração do projeto.",
    steps:[
      {label:"Serviços disponíveis",technology:"Gateway → Serviços",detail:"O gateway encaminha a requisição ao serviço responsável. Cada serviço persiste seus próprios dados."},
      {label:"Inventário indisponível",technology:"HTTP 503",detail:"Um chamado vinculado a equipamento depende de Inventário e retorna indisponibilidade quando esse serviço para."},
      {label:"Operação independente",technology:"Chamados → SQLite",detail:"Listar chamados e abrir um chamado sem equipamento permanecem possíveis. A falha não impede operações independentes."}
    ],
  },
  "marketplace-de-servicos": {
    title:"Da seleção ao checkout",
    intro:"Fluxo ilustrativo do checkout demo, separado do modo database com solicitações e agenda persistentes. Não há pagamento real.",
    steps:[
      {label:"Catálogo",technology:"Next.js · React",detail:"A pessoa navega por categorias e encontra o perfil de um prestador."},
      {label:"Pagamento simulado",technology:"Estado React",detail:"A escolha do meio de pagamento é mantida no estado do componente."},
      {label:"Validação",technology:"Formulário",detail:"O método selecionado deve ser conhecido. Não há campos de cartão nem coleta de dados financeiros; os totais são calculados em centavos."},
      {label:"Confirmação",technology:"Navegação",detail:"A conclusão leva a uma tela de confirmação. O protótipo não efetua cobrança."}
    ],
  },
};

const englishScenarios={
 bevans:{title:"From attendance to trip",intro:"Explore the conceptual flow. These examples illustrate the documented model without API calls.",steps:[{label:"Identity",technology:"Firebase → Spring Boot",detail:"The client sends its token. The API validates identity and access rules before changing data."},{label:"Attendance",technology:"App → API",detail:"Passengers select outbound, return or both. Attendance is tied to date and direction."},{label:"Trip execution",technology:"Spring Boot → PostgreSQL",detail:"The driver starts a trip with planned stops. Groups, attendance and executions are separate entities."},{label:"Location",technology:"API → Clients",detail:"Clients query trip position and distinguish fresh from older data. GPS field tests remain pending."}]},
 "helpdesk-ti":{title:"How the system responds to failure",intro:"Illustrative simulation based on documented behavior and integration tests.",steps:[{label:"Services available",technology:"Gateway → Services",detail:"The gateway routes requests to the responsible service. Each persists its own data."},{label:"Inventory unavailable",technology:"HTTP 503",detail:"Equipment-linked tickets depend on Inventory and return unavailable when that service stops."},{label:"Independent operation",technology:"Tickets → SQLite",detail:"Listing tickets and opening tickets without equipment remain available. Independent operations are unaffected."}]},
 "marketplace-de-servicos":{title:"From selection to checkout",intro:"Illustrative demo checkout, separate from database mode with persistent requests and bookings. No real payment.",steps:[{label:"Catalog",technology:"Next.js · React",detail:"The user browses categories and finds a provider profile."},{label:"Simulated payment",technology:"React state",detail:"The selected payment method is stored in component state."},{label:"Validation",technology:"Form",detail:"The selected method must be known. No card fields or financial data are collected; totals are calculated in integer cents."},{label:"Confirmation",technology:"Navigation",detail:"Completion leads to a confirmation screen. The prototype does not charge anything."}]}
};
export default function EngineeringLab({ slug, en=false }) {
  const [index, setIndex] = useState(0);
  const scenario = (en?englishScenarios:scenarios)[slug];
  if(!scenario) return null;
  const step = scenario.steps[index];
  return <section id="laboratorio" className="engineering-lab" aria-labelledby="lab-title">
    <p className="kicker">{en?"Interactive experience":"Experiência interativa"}</p><h2 id="lab-title">{scenario.title}</h2><p>{scenario.intro}</p>
    <div className="lab-layout">
      <div className="lab-steps" role="group" aria-label={en?"Technical flow steps":"Etapas do fluxo técnico"}>
        {scenario.steps.map((item, i) => <button key={item.label} type="button" aria-pressed={index === i} onClick={() => setIndex(i)}><span aria-hidden="true">{String(i+1).padStart(2,"0")}</span>{item.label}</button>)}
      </div>
      <div className="lab-output">
        <div className="lab-toolbar"><span>{en?"Documented flow":"Fluxo documentado"}</span><span>{index+1}/{scenario.steps.length}</span></div>
        <div className="lab-content" aria-live="polite" aria-atomic="true"><p className="kicker">{step.technology}</p><h3>{step.label}</h3><p>{step.detail}</p></div>
        <div className="lab-progress" aria-hidden="true">{scenario.steps.map((s,i)=><span key={s.label} className={i<=index?"complete":""}/>)}</div>
        <div className="actions"><button type="button" disabled={index===0} onClick={()=>setIndex(i=>i-1)}>{en?"← Previous":"← Anterior"}</button><button type="button" disabled={index===scenario.steps.length-1} onClick={()=>setIndex(i=>i+1)}>{en?"Next →":"Próxima →"}</button></div>
      </div>
    </div>
  </section>;
}
