export type Screen = { src: string; caption: string };

export interface Project {
  title: string;
  category: string;
  year: string;
  summary: string;
  need: string;
  solution: string;
  engineering: string;
  stack: string[];
  gallery: Screen[];
  repo: string;
  demo?: string;
  mobileRepo?: string;
}

function screen(file: string, caption: string): Screen {
  return { src: `/projetos/${file}.webp`, caption };
}

export const PROJECTS: Project[] = [
  {
    title: "Null-Dot",
    category: "Assistente de desktop",
    year: "2026",
    summary: "Fiz uma versão minha em pixel art que mora na tela do computador, acompanha meus estudos e me lembra das tarefas.",
    need: "Eu queria consultar minha agenda e pedir ajuda à IA sem sair da janela em que estava trabalhando. Também queria continuar usando o assistente sem internet.",
    solution: "Criei um mascote que fica sobre a área de trabalho. Ele recebe lembretes do TaskHub, acompanha o tempo de estudo e abre um chat para consultar informações ou automatizar ações no navegador.",
    engineering: "O assistente escolhe entre modelos locais e serviços na nuvem. Se a conexão cair, pode continuar com um modelo local. Ações que podem apagar dados ficam na fila até eu aprovar.",
    stack: ["Electron", "TypeScript", "React", "Node.js", "Playwright"],
    gallery: [
      screen("null-dot-3", "O mascote em diferentes momentos da rotina."),
      screen("null-dot-1", "Conversa com o assistente e fila de ações para aprovação."),
      screen("null-dot-2", "Escolha dos modelos de IA locais e na nuvem."),
    ],
    repo: "pet-nulldot",
  },
  {
    title: "Viana Barber",
    category: "Site comercial",
    year: "2026",
    summary: "Um site para escolher o corte, comparar os planos da barbearia e pedir um horário pelo WhatsApp.",
    need: "Antes de marcar um corte, o cliente quer saber quanto vai pagar, onde fica a barbearia e se ela está aberta. Quando tudo isso está espalhado em posts, até uma consulta simples vira uma troca de mensagens.",
    solution: "Reuni serviços, preços, planos mensais, endereço e horários em uma página que funciona no celular. O botão de agendamento abre a conversa com a barbearia com uma mensagem pronta para enviar.",
    engineering: "Separei os dados comerciais dos componentes em Next.js. Quando um preço ou horário muda, basta editar um único arquivo para atualizar as seções que usam essa informação.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    gallery: [
      screen("viana-1", "A página inicial apresenta a barbearia e o atalho para agendamento."),
      screen("viana-2", "Catálogo de cortes e serviços com os preços por item."),
      screen("viana-3", "Comparação dos planos mensais e dos serviços incluídos."),
    ],
    repo: "viana-barber",
    demo: "https://viana-barber.vercel.app/",
  },
  {
    title: "TaskHub",
    category: "Desktop e Android",
    year: "2026",
    summary: "Meu organizador de projetos, calendário e blocos de estudo, com acesso offline no computador e no celular.",
    need: "Eu planejo os estudos no computador, mas nem sempre estou perto dele na hora de conferir o próximo compromisso. Precisava levar as tarefas comigo e registrar o que concluí mesmo sem conexão.",
    solution: "No computador, divido projetos em tarefas, defino recorrências e recebo lembretes. No Android, abro a lista do dia e uso o Modo Caverna para cronometrar uma sessão de estudo.",
    engineering: "Os dois aplicativos salvam os dados localmente. Implementei uma sincronização por USB com backup e resolução de alterações por item. No desktop, a integração opcional com Google Tarefas e Agenda usa OAuth 2.0.",
    stack: ["Electron", "React", "TypeScript", "SQLite", "Capacitor"],
    gallery: [
      screen("taskhub-2", "Calendário mensal e compromissos do dia selecionado."),
      screen("taskhub-1", "Tarefas do dia organizadas por horário e prioridade."),
      screen("taskhub-3", "Visão de um projeto com tarefas e progresso."),
      screen("android-2", "O cronômetro de estudos do Modo Caverna no Android."),
    ],
    repo: "task-hub-desktop",
    mobileRepo: "task-hub-mobile",
  },
  {
    title: "Escudo AdBlock",
    category: "Extensão para Chrome",
    year: "2026",
    summary: "Uma extensão que bloqueia anúncios, pop-ups e rastreadores e permite ajustar a proteção em cada site.",
    need: "Um anúncio pode cobrir o texto que estou lendo ou abrir uma aba no meio de um clique. Às vezes, porém, uma regra de bloqueio interfere no funcionamento da página.",
    solution: "Criei um painel para conferir o que foi bloqueado, ativar grupos de regras e liberar um domínio específico. Assim, uma exceção em uma página mantém a proteção nas outras.",
    engineering: "Usei a API declarativeNetRequest do Chrome para aplicar regras de rede. Scripts de conteúdo cuidam dos elementos que sobram na tela, como espaços vazios de anúncios.",
    stack: ["JavaScript", "Manifest V3", "CSS"],
    gallery: [
      screen("escudo-1", "Painel com contagem de bloqueios e controles de proteção."),
      screen("escudo-2", "Exceções e regras personalizadas por domínio."),
      screen("escudo-3", "Como as quatro camadas de proteção se dividem."),
    ],
    repo: "escudo-adblock-chrome",
  },
  {
    title: "Usuários e atividades",
    category: "Aplicação web em Java",
    year: "2025",
    summary: "Um sistema de cadastro que permite localizar uma conta, editar os dados e consultar o histórico de atividades.",
    need: "Em um cadastro com várias contas, cada ação precisa ficar ligada à pessoa certa. Usei esse problema para estudar como uma requisição percorre uma aplicação Java até chegar ao banco de dados.",
    solution: "Depois do login, é possível cadastrar, pesquisar, editar ou excluir usuários. A tela de histórico mostra as ações registradas para a conta escolhida e o momento em que ocorreram.",
    engineering: "Separei as telas JSP, os Servlets e as consultas JDBC. No H2, uma chave estrangeira liga atividades e usuários. No exercício, excluir uma conta também remove os registros associados a ela.",
    stack: ["Java", "Servlets", "JSP", "JDBC", "SQL", "H2"],
    gallery: [
      screen("java-2", "Lista de usuários com busca e ações de edição."),
      screen("java-1", "Formulário de cadastro de uma nova conta."),
      screen("java-3", "Histórico de atividades e relação entre as tabelas no banco."),
    ],
    repo: "pagina-usuario-java-sql",
  },
  {
    title: "Vitrine Vans",
    category: "Projeto em equipe",
    year: "2025",
    summary: "Um estudo de loja virtual que fiz em equipe para explorar como apresentar um catálogo em telas de tamanhos diferentes.",
    need: "Queríamos dar destaque a lançamentos sem dificultar a comparação entre os outros modelos, especialmente nas telas menores.",
    solution: "Montamos uma vitrine inspirada na Vans com uma campanha de abertura, destaques e uma grade com fotos, nomes e preços. O protótipo cobre a navegação pelo catálogo, sem processar compras.",
    engineering: "Dividimos o catálogo em componentes React com três tamanhos de apresentação. Cada bloco reorganiza os produtos de acordo com a largura disponível, mantendo a mesma estrutura de dados.",
    stack: ["Next.js", "React", "JavaScript", "CSS"],
    gallery: [
      screen("vans-1", "Campanha de abertura e navegação da loja conceitual."),
      screen("vans-2", "Modelos em destaque com fotos e preços."),
      screen("vans-3", "Vitrine com produtos menores e blocos de campanha."),
    ],
    repo: "ecommerce-vans",
    demo: "https://vans-projeto2-ano.vercel.app/",
  },
  {
    title: "Stuart e o Castelo Perdido",
    category: "Jogo para navegador",
    year: "2025",
    summary: "Um labirinto que muda a cada partida. O desafio é encontrar a Excalibur e chegar ao castelo em poucos passos.",
    need: "Queria descobrir como criar um tabuleiro diferente a cada partida sem colocar o personagem e os obstáculos na mesma posição. Também precisava verificar as regras sem jogar todas as fases à mão.",
    solution: "O jogador guia Stuart por um mapa de 50 por 50 casas. Para atravessar o portão do castelo, precisa buscar a Excalibur. Um contador registra os movimentos para que dê para comparar as tentativas.",
    engineering: "Isolei a geração do mapa, as colisões e as condições de entrada no castelo em funções independentes do React. Assim, os testes do Node conseguem exercitar a lógica sem abrir o navegador.",
    stack: ["Next.js", "React", "JavaScript", "node:test"],
    gallery: [
      screen("stuart-1", "Tela de abertura da aventura de Stuart."),
      screen("stuart-2", "Tabuleiro no começo da partida, com o contador zerado."),
      screen("stuart-3", "Deslocamento de Stuart entre os obstáculos do mapa."),
    ],
    repo: "maze-game",
    demo: "https://labirinto-rho.vercel.app/",
  },
];
