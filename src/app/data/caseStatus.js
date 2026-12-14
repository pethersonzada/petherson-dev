// Status describes the verified scope of the project, not real-world adoption.
const status={
 bevans:{status:["Piloto","Pilot"],next:["Piloto em validação, com cadastro público fechado. Testes de GPS em campo ainda pendentes.","Pilot in validation, with public registration closed. Field GPS testing remains pending."]},
 devproof:{status:["Demo","Demo"],next:["MVP disponível para demonstração, sem cobrança ativa. Limites distribuídos ainda precisam ser validados antes de ampliar o uso.","Demonstrable MVP, with no active billing. Next step: validate distributed rate limits before scaling."]},
 "rm-control":{status:["Demo","Demo"],next:["Demonstração e homologação com dados de teste, sem uso corporativo autorizado comprovado.","Demo and test environment using fictional data; no verified authorized corporate use."]},
 "marketplace-de-servicos":{status:["Demo","Demo"],next:["Demonstração pública sem pagamento real. Próximo passo: validar banco hospedado e recuperação de senha com serviço de e-mail configurado.","Public demo without real payments. Next step: validate a hosted database and password recovery with a configured email service."]},
 "helpdesk-ti":{status:["Demo","Demo"],next:["Demonstração local com Docker Compose; hospedagem pública não comprovada.","Local demonstration using Docker Compose; public hosting is not established."]},
 "face-recognition":{status:["Demo","Demo"],next:["Protótipo de presença local e plataforma web demonstrável. Antes do uso em campo, validar precisão, consentimento específico e explícito para biometria, segurança, retenção e direitos dos titulares. Não há certificação LGPD.","Local attendance prototype and demonstrable web platform. Before field use, validate accuracy, specific and explicit biometric consent, security, retention and data subject rights. No LGPD certification is claimed."]}
};
export function caseStatus(slug,en=false){const i=en?1:0,entry=status[slug];return {label:entry.status[i],next:entry.next[i]};}
