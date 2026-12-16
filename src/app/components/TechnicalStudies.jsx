import Link from "next/link";
const studies = [
  {
    "slug": "bevans",
    "pt": [
      "BeVans: regras de negócio e operação",
      "Sistema de transporte universitário em validação. Desenvolvi a base técnica de mobile, web e API para separar turmas, presença por data e sentido e execução da viagem.",
      "React Native/Expo, TypeScript, Next.js, Java 21, Spring Boot, PostgreSQL, Firebase, Mapbox e OR-Tools. A consolidação preserva Android e Web em apps separados com contratos compartilhados. A API valida identidade e autorização; a rota ordena pontos intermediários com extremos fixos.",
      "CI de contratos compartilhados, qualidade web e navegação com backend aprovado na main. Homologação física e GPS em campo continuam pendentes. Aprendizado: contrato aprovado não substitui jornada real."
    ],
    "en": [
      "BeVans: business rules and operations",
      "University transportation system under validation. I built the mobile, web and API foundation to separate groups, attendance by date and direction, and trip execution.",
      "React Native/Expo, TypeScript, Next.js, Java 21, Spring Boot, PostgreSQL, Firebase, Mapbox and OR-Tools. Android and web remain separate apps in a monorepo with shared contracts. The API validates identity and authorization; routes order intermediate stops with fixed endpoints.",
      "Shared contract, web quality and cross-backend navigation CI passed on main. Physical acceptance and field GPS testing remain pending. Passing contracts do not replace real journeys."
    ],
    "links": [
      [
        "Monorepo",
        "https://github.com/pethersonzada/bevans-frontend"
      ],
      [
        "CI",
        "https://github.com/pethersonzada/bevans-frontend/actions/runs/49596735040"
      ],
      [
        "Backend",
        "https://github.com/pethersonzada/bevans-backend"
      ]
    ]
  },
  {
    "slug": "mcp",
    "pt": [
      "Infraestrutura e automação MCP",
      "Integração de agentes com ambientes Linux reais em Oracle Cloud. Configurei e validei ferramentas administrativas de escopo definido para evitar acesso indiscriminado ao servidor.",
      "MCP, OAuth 2.0, escopos administrativos, systemd, PostgreSQL e proxies reversos. Os diagnósticos retornaram restrições de privilégio e isolamento; os conectores têm operações específicas, não uma interface de shell genérica.",
      "Em 16/12/2026, ambos os conectores responderam a consultas autorizadas. O BeVans registrou um ensaio bem-sucedido de restauração em banco separado. Não se presume que todas as operações de escrita foram homologadas. Aprendizado: backup precisa de teste de recuperação."
    ],
    "en": [
      "Infrastructure and MCP automation",
      "Agent integration with actual Linux environments on Oracle Cloud. I configured and validated scoped administrative tools to avoid unrestricted server access.",
      "MCP, OAuth 2.0, administrative scopes, systemd, PostgreSQL and reverse proxies. Diagnostics reported privilege restrictions and isolation; connectors expose specific operations rather than a generic shell interface.",
      "On Dec 16, 2026 both connectors answered authorized queries. BeVans recorded a successful restore rehearsal in a separate database. Not all write operations have been verified. Backups need recovery tests."
    ],
    "links": [
      [
        "CI: backup / restore",
        "https://github.com/pethersonzada/bevans-backend/actions/runs/49714360400"
      ]
    ]
  },
  {
    "slug": "ai-video-creator",
    "pt": [
      "AI Video Creator: processamento audiovisual",
      "Projeto pessoal em desenvolvimento para organizar roteiros, cenas e geração audiovisual. Trabalho com persistência, integração de provedores e validação de saídas.",
      "Python, FastAPI, PostgreSQL, FFmpeg e renderização em navegador. Há código de renderização offline com narração e validação de storyboard, além de experimentos 3D. A API de persistência limita recursos e requisições.",
      "Uma execução histórica de CI concluiu a renderização de um filme completo e verificações de vídeo, áudio e decodificação; o binário não está disponível para inspeção nesta revisão. Backend e verificações de saúde respondem. Diagnósticos recentes mostram etapas de storyboard concluídas e falhas de provedores; exportação integral atual não foi confirmada. Aprendizado: readiness da API não equivale à conclusão do processamento audiovisual."
    ],
    "en": [
      "AI Video Creator: audiovisual processing",
      "Personal project under development to organize scripts, scenes and audiovisual generation. I work on persistence, provider integration and output validation.",
      "Python, FastAPI, PostgreSQL, FFmpeg and browser rendering. Offline narrated rendering and storyboard validation code exist alongside 3D experiments. The persistence API limits resources and request size.",
      "A historical CI run completed full-film rendering and video, audio and decode verification; the binary was not available for inspection in this review. The backend responds to health checks. Recent diagnostics show successful storyboard stages and provider failures; current full export is not confirmed. API readiness does not prove completion of audiovisual processing."
    ],
    "links": []
  },
  {
    "slug": "android",
    "pt": [
      "Distribuição privada Android: segurança de atualização",
      "Arquitetura candidata do BeVans para atualizar o app sem distribuição pública de APKs nem interferência em viagens ativas.",
      "Canais stable e experimental, manifesto RSA-SHA256, assinatura Android, SHA-256, versionCode crescente, autorização Firebase, HTTP Range e reserva operacional. Pipeline com etapas separadas de build, assinatura e publicação. A instalação depende de consentimento e verificação de estado.",
      "Código consolidado em 15/12/2026; publicação privada, ativação da distribuição e homologação em aparelho físico ainda não comprovadas. Rollback do servidor não autoriza downgrade de APK instalado. Aprendizado: disponibilidade e segurança operacional precisam ser verificadas juntas."
    ],
    "en": [
      "Private Android distribution: update security",
      "BeVans candidate architecture for updating the app without public APK distribution or disrupting active trips.",
      "Stable and experimental channels, RSA-SHA256 manifest, Android signing, SHA-256, increasing versionCode, Firebase authorization, HTTP Range and operational reservation. Separate build, signing and publication stages. Installation requires consent and state checks.",
      "Code consolidated Dec 15, 2026; private publication, distribution activation and physical-device acceptance are not confirmed. Server rollback does not authorize an installed APK downgrade. Operational safety and availability need joint validation."
    ],
    "links": [
      [
        "Frontend",
        "https://github.com/pethersonzada/bevans-frontend"
      ],
      [
        "Backend",
        "https://github.com/pethersonzada/bevans-backend"
      ]
    ]
  }
];
export default function TechnicalStudies({en=false}) {
 return <div className="wrap"><section className="studio-profile"><h1>{en?"Technical case studies":"Estudos de caso técnicos"}</h1><div><p>{en?"Personal and academic projects. Evidence and limits as of December 16, 2026.":"Projetos pessoais e acadêmicos. Evidências e limites em 16 de dezembro de 2026."}</p><Link href={en?"/en":"/"} prefetch={false}>{en?"Back to home":"Voltar ao início"}</Link></div></section>{studies.map(study=>{const [title,context,architecture,evidence]=en?study.en:study.pt;return <section key={study.slug} id={study.slug} className="studio-profile" aria-labelledby={study.slug+"-title"}><h2 id={study.slug+"-title"}>{title}</h2><div><h3>{en?"Context and contribution":"Contexto e contribuição"}</h3><p>{context}</p><h3>{en?"Architecture and decisions":"Arquitetura e decisões"}</h3><p>{architecture}</p><h3>{en?"Evidence, limitations and lessons":"Evidências, limitações e aprendizados"}</h3><p>{evidence}</p>{study.links.length>0&&<ul>{study.links.map(([label,url])=><li key={url}><a href={url}>{label}</a></li>)}</ul>}</div></section>})}</div>;
}
