const base = "https://github.com/pethersonzada/";
export const projetos = [
  [
    "Guardsent",
    "Aplicações",
    "Aplicativo Android nativo em Kotlin e Jetpack Compose para proteção experimental de apps. Monitoramento por eventos de uso, sobreposição e atualizações verificadas; não é uma barreira de segurança.",
    "guardsent-mobile",
  ],
  [
    "Foreword",
    "Aplicações",
    "Estúdio de vídeos verticais com cenas 3D, narração, legendas e exportação MP4 no navegador. Storyboards editáveis e renderização local.",
    "foreword-frontend",
  ],
  [
    "Mercavilo",
    "Aplicações",
    "Aplicativo de compras em React Native e Expo com base offline em SQLite e API NestJS. A etapa atual implementa navegação, infraestrutura e conectividade; listas e preços ainda estão em desenvolvimento.",
    "mercavilo-mobile",
  ],
  [
    "Modelo de score de crédito",
    "Dados",
    "Experimento em Python para estimar a categoria de score a partir de registros de clientes.",
    "credit-score-predictor-IA",
  ],
  [
    "Cancelamento de clientes",
    "Dados",
    "Notebook e script Python para explorar registros de cancelamento.",
    "client-data-analysis",
  ],
  [
    "Dashboard comercial",
    "Dados",
    "Painel Power BI acompanhado da planilha de origem e da exportação em PDF.",
    "dashboard-comercial",
  ],
  [
    "Biblioteca virtual",
    "Aplicações",
    "Modelagem de dados com diagramas no brModelo e no draw.io.",
    "sistema-biblioteca-virtual",
  ],
  [
    "Vought Connect",
    "Aplicações",
    "Projeto de interface web disponível no diretório projeto-vought.",
    "vought-connect",
  ],
  [
    "OCI Instance Hunter",
    "Automação",
    "Script Python com SDK OCI, descoberta de imagem e domínio, tentativas limitadas e backoff para provisionamento; execução via GitHub Actions.",
    "oci-instance-hunter",
  ],
  [
    "Cadastro automatizado",
    "Automação",
    "Script Python e arquivo de produtos para automatizar a entrada de dados.",
    "py-auto-entry",
  ],
].map(([nome, grupo, resumo, repo]) => ({
  nome,
  grupo,
  resumo,
  url: base + repo,
}));
