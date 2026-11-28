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
    intro:"Fluxo ilustrativo do protótipo, sem pagamento real nem coleta de dados.",
    steps:[
      {label:"Catálogo",technology:"Next.js · React",detail:"A pessoa navega por categorias e encontra o perfil de um prestador."},
      {label:"Pagamento simulado",technology:"Estado React",detail:"A escolha do meio de pagamento é mantida no estado do componente."},
      {label:"Validação",technology:"Formulário",detail:"Ao confirmar cartão, os campos são verificados. Se faltar informação, a interface mostra uma mensagem."},
      {label:"Confirmação",technology:"Navegação",detail:"A conclusão leva a uma tela de confirmação. O protótipo não efetua cobrança."}
    ],
  },
};

export default function EngineeringLab({ slug }) {
  const [index, setIndex] = useState(0);
  const scenario = scenarios[slug];
  if(!scenario) return null;
  const step = scenario.steps[index];
  return <section id="laboratorio" className="engineering-lab" aria-labelledby="lab-title">
    <p className="kicker">Experiência interativa</p><h2 id="lab-title">{scenario.title}</h2><p>{scenario.intro}</p>
    <div className="lab-layout">
      <div className="lab-steps" role="group" aria-label="Etapas do fluxo técnico">
        {scenario.steps.map((item, i) => <button key={item.label} type="button" aria-pressed={index === i} onClick={() => setIndex(i)}><span aria-hidden="true">{String(i+1).padStart(2,"0")}</span>{item.label}</button>)}
      </div>
      <div className="lab-output">
        <div className="lab-toolbar"><span>Fluxo documentado</span><span>{index+1}/{scenario.steps.length}</span></div>
        <div className="lab-content" aria-live="polite" aria-atomic="true"><p className="kicker">{step.technology}</p><h3>{step.label}</h3><p>{step.detail}</p></div>
        <div className="lab-progress" aria-hidden="true">{scenario.steps.map((s,i)=><span key={s.label} className={i<=index?"complete":""}/>)}</div>
        <div className="actions"><button type="button" disabled={index===0} onClick={()=>setIndex(i=>i-1)}>← Anterior</button><button type="button" disabled={index===scenario.steps.length-1} onClick={()=>setIndex(i=>i+1)}>Próxima →</button></div>
      </div>
    </div>
  </section>;
}
