import projectUserSystem from "@/assets/RegistroDeUsuario.png";
import projectUserSystem2 from "@/assets/preview-java-sql-2.png";
import projectUserSystem3 from "@/assets/preview-java-sql-3.png";
import projectNullDot from "@/assets/preview-pet-nulldot.png";
import projectNullDot2 from "@/assets/preview-pet-nulldot-2.png";
import projectNullDot3 from "@/assets/preview-pet-nulldot-3.png";
import projectVianaBarber from "@/assets/preview-viana-barber.png";
import projectVianaBarber2 from "@/assets/preview-viana-barber-2.png";
import projectVianaBarber3 from "@/assets/preview-viana-barber-3.png";
import projectTaskHub from "@/assets/preview-task-hub.png";
import projectEscudo from "@/assets/preview-escudo-adblock.png";
import projectVans from "@/assets/vans-opt.jpg";

export interface PracticeTab {
  id: string;
  label: string;
  summary: string;
  routines: string[];
  stack: string[];
  artifactTitle: string;
  artifactLang: string;
  artifactBody: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  context: string;
  period: string;
  description: string;
  highlights: string[];
  stack: string[];
  image: string;
  imageAlt: string;
  gallery?: Array<{ src: string; alt: string; label: string }>;
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  bullets: string[];
  tags: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  status: string;
  focus: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
}

export const PROFILE = {
  fullName: "Marcos Vinicius Gonçalves Piedade",
  shortName: "Marcos Vinicius",
  role: "Desenvolvedor Full-Stack Júnior — TypeScript, React, Java & SQL",
  location: "Goiânia, GO",
  availability: "Remoto (Brasil) ou Presencial/Híbrido em Goiânia",
  email: "marcosvgp14@gmail.com",
  phone: "(62) 99341-6607",
  linkedin: "https://www.linkedin.com/in/marcos-vinicius-306151275",
  github: "https://github.com/vnz1nx",
  heroSummary:
    "Graduando em Engenharia de Software (UniGoiás) e Técnico em Informática para Internet (IF Goiano). Experiência prática na Metaprime Sistemas com migração de dados, otimização SQL (PostgreSQL/MySQL), ambientes Linux e desenvolvimento full-stack em TypeScript, React, Next.js, Java e Electron.",
} as const;

export const PRACTICE_TABS: PracticeTab[] = [
  {
    id: "dados",
    label: "Migração & SQL",
    summary:
      "Atuação direta na integridade de bases de produção: migração entre sistemas de clientes, ajuste de consultas SQL lentas e sustentação em Linux (Ubuntu).",
    routines: [
      "Migração estruturada de registros com validação de chaves, integridade referencial e conferência pós-carga.",
      "Otimização e reescrita de consultas SQL em PostgreSQL e MySQL para rotinas de produção.",
      "Monitoramento contínuo de ambientes Linux (Ubuntu) e controle de scripts via Git.",
    ],
    stack: [
      "SQL",
      "PostgreSQL",
      "MySQL",
      "H2",
      "JDBC",
      "Migração de Dados",
      "Otimização de Consultas",
      "Modelagem e Validação",
      "Linux (Ubuntu)",
      "Git / GitHub",
    ],
    artifactTitle: "validacao_integridade.sql",
    artifactLang: "SQL · PostgreSQL / MySQL",
    artifactBody: `-- Conferência de integridade referencial pós-migração
SELECT u.id, u.email, COUNT(a.id) AS total_atividades
FROM usuarios u
LEFT JOIN historico_atividades a
  ON a.usuario_id = u.id
GROUP BY u.id, u.email
ORDER BY total_atividades DESC;

-- Relacionamento aplicado em projeto Java + SQL (H2)
FOREIGN KEY (usuario_id)
  REFERENCES usuarios(id)
  ON DELETE CASCADE;`,
  },
  {
    id: "erp",
    label: "Suporte ERP & QA",
    summary:
      "Ponte entre clientes e engenharia: investigação de erros em sistemas ERP, homologação de novas entregas e documentação que reduz retrabalho recorrente.",
    routines: [
      "Suporte técnico consultivo a sistemas ERP via acesso remoto, conduzindo diagnóstico e tickets complexos.",
      "Homologação, testes de novas funcionalidades e validação de rotinas em apoio à equipe de desenvolvimento.",
      "Produção de documentações técnicas, FAQs e guias de procedimentos para padronizar o atendimento.",
    ],
    stack: [
      "Sistemas ERP",
      "Gestão de Tickets",
      "Acesso Remoto",
      "Homologação e Testes",
      "Documentação Técnica (FAQs)",
      "Scrum",
      "Kanban",
      "UML",
      "Pacote Office",
    ],
    artifactTitle: "fluxo_homologacao_erp.txt",
    artifactLang: "Rotina Operacional · ERP",
    artifactBody: `1. Triagem      -> Reprodução do erro via acesso remoto e coleta de logs
2. Diagnóstico  -> Validação da regra de negócio e consulta direta no banco SQL
3. Homologação  -> Teste funcional da correção antes da liberação ao cliente
4. Registro     -> Atualização de FAQ e guia de procedimento para a equipe`,
  },
  {
    id: "dev",
    label: "Java & Web",
    summary:
      "Base sólida de programação orientada a objetos, desenvolvimento web em camadas (MVC) e interfaces responsivas com React e Next.js.",
    routines: [
      "Construção de aplicações web em Java (Servlets/JSP) integradas a banco relacional via JDBC.",
      "Desenvolvimento de interfaces componentizadas e responsivas com React.js, Next.js, JavaScript e CSS.",
      "Automação e lógica de programação em Python e C, além de apps mobile em React Native.",
    ],
    stack: [
      "Java (POO, MVC, Servlets/JSP)",
      "Python",
      "C",
      "React.js",
      "Next.js",
      "React Native",
      "JavaScript",
      "HTML5 / CSS",
      "APIs RESTful",
      "Windows & Linux",
    ],
    artifactTitle: "arquitetura_mvc_java.txt",
    artifactLang: "Java Web · Servlets + JDBC",
    artifactBody: `src/
 ├── model/       -> Entidades Usuário e Atividade (POO)
 ├── dao/         -> Persistência JDBC com PreparedStatement (SQL / H2)
 ├── controller/  -> Servlets de autenticação, busca e CRUD
 └── view/        -> Páginas JSP com histórico vinculado por FK`,
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "pet-nulldot",
    title: "Null-Dot — Agente Desktop Autônomo Multi-Modelo",
    context: "Electron · Full-Stack & Automação Local",
    period: "2026",
    description:
      "Assistente desktop com roteador multi-modelo (IA offline via Ollama/Bonsai e nuvem via Gemini/OpenAI/Anthropic), automação web com Playwright, ponte local com o TaskHub e camada explícita de aprovação humana para comandos destrutivos.",
    highlights: [
      "Fallback automático para modelos locais quando a rede fica indisponível.",
      "Camada de segurança que intercepta comandos destrutivos (rm -rf, sudo, git push/reset) exigindo aprovação explícita.",
    ],
    stack: ["TypeScript", "React 19", "Electron", "Node.js", "Python", "Playwright"],
    image: projectNullDot,
    imageAlt: "Painel do agente desktop Null-Dot com fila de aprovação humana e roteador multi-modelo",
    gallery: [
      { src: projectNullDot, alt: "Painel Chat e fila de aprovação humana do Null-Dot", label: "Chat & Segurança" },
      { src: projectNullDot2, alt: "Roteador multi-modelo offline e nuvem do Null-Dot", label: "Modelos & União" },
      { src: projectNullDot3, alt: "Mascote interativo Mini-vnz1nxz com rotina viva", label: "Mascote & Overlay" },
    ],
    githubUrl: "https://github.com/vnz1nx/pet-nulldot",
    featured: true,
  },
  {
    id: "viana-barber",
    title: "Viana Barber — Landing Page & Conversão",
    context: "Produto Web Real · Next.js",
    period: "2026",
    description:
      "Landing page comercial responsiva para barbearia, centralizando serviços, planos mensais recorrentes, identidade da marca e agendamento em um clique via WhatsApp com dados configuráveis em um único módulo TypeScript.",
    highlights: [
      "Arquitetura limpa em Next.js 14 App Router + Tailwind CSS pronta para produção na Vercel.",
      "Publicada online com carregamento rápido e foco mobile-first.",
    ],
    stack: ["Next.js 14", "React", "TypeScript", "Tailwind CSS"],
    image: projectVianaBarber,
    imageAlt: "Landing page da Viana Barber com serviços e agendamento via WhatsApp",
    gallery: [
      { src: projectVianaBarber, alt: "Hero principal da Viana Barber", label: "Hero" },
      { src: projectVianaBarber2, alt: "Catálogo de serviços e preços da Viana Barber", label: "Serviços" },
      { src: projectVianaBarber3, alt: "Planos mensais recorrentes e contato", label: "Planos" },
    ],
    githubUrl: "https://github.com/vnz1nx/viana-barber",
    liveUrl: "https://viana-barber.vercel.app/",
  },
  {
    id: "pagina-usuario-java-sql",
    title: "Sistema Web de Gestão de Usuários e Atividades",
    context: "Back-end Java & Banco Relacional",
    period: "2025",
    description:
      "Aplicação web MVC em Java (Servlets/JSP) integrada ao banco relacional H2 via JDBC, com autenticação, operações CRUD, busca filtrada e histórico de atividades vinculado por chave estrangeira com exclusão em cascata.",
    highlights: [
      "Persistência direta via JDBC com integridade referencial (ON DELETE CASCADE).",
      "Separação de responsabilidades em camadas MVC sem frameworks pesados.",
    ],
    stack: ["Java", "Servlets / JSP", "JDBC", "SQL (H2)", "MVC"],
    image: projectUserSystem,
    imageAlt: "Tela do Sistema Web de Gestão de Usuários e Atividades em Java e SQL",
    gallery: [
      { src: projectUserSystem, alt: "Tela de cadastro de usuário em Java Servlets/JSP", label: "Registro" },
      { src: projectUserSystem2, alt: "Listagem CRUD e busca filtrada de usuários", label: "CRUD & Busca" },
      { src: projectUserSystem3, alt: "Histórico de atividades e schema SQL com ON DELETE CASCADE", label: "Histórico & SQL" },
    ],
    githubUrl: "https://github.com/vnz1nx/pagina-usuario-java-sql",
  },
  {
    id: "task-hub-desktop",
    title: "TaskHub Desktop & Mobile — Ecossistema Offline-First",
    context: "Desktop + Android · Produtividade",
    period: "2026",
    description:
      "Organizador pessoal offline-first de tarefas, projetos, calendário e Modo Caverna em Electron + Capacitor, otimizado para baixo consumo de RAM com sincronização Google (OAuth 2.0) e sincronização direta com Android.",
    highlights: [
      "Otimização explícita de memória no Electron (GPU desativada + limite de heap V8).",
    ],
    stack: ["Electron", "React 19", "TypeScript", "Capacitor", "OAuth 2.0"],
    image: projectTaskHub,
    imageAlt: "Interface do TaskHub Desktop com projetos e tarefas offline-first",
    githubUrl: "https://github.com/vnz1nx/task-hub-desktop",
  },
  {
    id: "escudo-adblock-chrome",
    title: "Escudo AdBlock — Extensão Chrome Manifest V3",
    context: "Extensão de Navegador · Zero Dependências",
    period: "2026",
    description:
      "Bloqueador de anúncios, pop-ups, clickbait e rastreadores feito em Manifest V3 nativo (declarativeNetRequest) dividido em 4 rulesets independentes e whitelist por domínio.",
    highlights: [
      "Zero dependências externas e alternância granular por camada de proteção.",
    ],
    stack: ["Chrome MV3", "JavaScript", "declarativeNetRequest", "CSS"],
    image: projectEscudo,
    imageAlt: "Popup da extensão Escudo AdBlock com camadas de proteção ativas",
    githubUrl: "https://github.com/vnz1nx/escudo-adblock-chrome",
  },
  {
    id: "ecommerce-vans",
    title: "E-commerce Vans — Vitrine Responsiva",
    context: "Front-end Colaborativo · Next.js",
    period: "2025",
    description:
      "Vitrine de loja virtual responsiva desenvolvida em equipe com foco em componentização, catálogo em múltiplas escalas e deploy contínuo na Vercel.",
    highlights: [
      "Interface componentizada em Next.js 15 e React 19 com deploy público ativo.",
    ],
    stack: ["Next.js 15", "React 19", "JavaScript", "CSS"],
    image: projectVans,
    imageAlt: "Interface responsiva do e-commerce de tênis Vans",
    githubUrl: "https://github.com/vnz1nx/ecommerce-vans",
    liveUrl: "https://vans-projeto2-ano.vercel.app/",
  },
  {
    id: "maze-game",
    title: "Stuart e o Castelo Perdido — Jogo de Labirinto 2D",
    context: "Lógica & Testes · Next.js",
    period: "2025",
    description:
      "Jogo 2D em tabuleiro 50×50 com geração procedural sem conflitos, detecção de colisões e lógica pura isolada coberta por testes unitários (node:test).",
    highlights: [
      "Separação entre motor de regras testável e interface React/Next.js.",
    ],
    stack: ["Next.js 15", "React 19", "JavaScript", "node:test"],
    image: "",
    imageAlt: "Tela inicial do jogo Stuart e o Castelo Perdido",
    githubUrl: "https://github.com/vnz1nx/maze-game",
    liveUrl: "https://labirinto-rho.vercel.app/",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "metaprime-dba",
    role: "Desenvolvedor Júnior — DBA / Data Migration",
    company: "Metaprime Sistemas",
    location: "Goiânia, GO",
    period: "Ago 2025 — Fev 2026",
    bullets: [
      "Migração de dados e validação de integridade das informações em sistemas de clientes utilizando PostgreSQL e MySQL.",
      "Otimização e ajuste de consultas SQL para sustentar rotinas de produção com confiabilidade.",
      "Suporte a ambientes de produção em Linux (Ubuntu), monitoramento contínuo e versionamento com Git.",
    ],
    tags: ["PostgreSQL", "MySQL", "Migração de Dados", "SQL", "Linux (Ubuntu)", "Git"],
  },
  {
    id: "metaprime-suporte",
    role: "Analista de Suporte Técnico",
    company: "Metaprime Sistemas",
    location: "Goiânia, GO",
    period: "Fev 2025 — Ago 2025",
    bullets: [
      "Suporte técnico consultivo a sistemas ERP via acesso remoto, análise de erros e gestão de tickets complexos.",
      "Homologação, testes de novas funcionalidades e validação de rotinas em apoio direto à equipe de desenvolvimento.",
      "Elaboração de documentações técnicas, FAQs e guias de procedimentos para padronizar o atendimento.",
    ],
    tags: ["Sistemas ERP", "Gestão de Tickets", "Acesso Remoto", "Homologação", "Documentação"],
  },
  {
    id: "malhas-brasil",
    role: "Repositor — Jovem Aprendiz",
    company: "Malhas Brasil Ltda.",
    location: "Goiânia, GO",
    period: "Mar 2021 — Fev 2022",
    bullets: [
      "Atendimento direto ao cliente, organização de ambiente e suporte contínuo à rotina operacional.",
    ],
    tags: ["Atendimento ao Cliente", "Organização Operacional"],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: "unigoias",
    degree: "Bacharelado em Engenharia de Software",
    institution: "UniGoiás",
    location: "Goiânia, GO",
    status: "Em andamento · Previsão Nov 2029",
    focus: "Engenharia de requisitos, modelagem UML, metodologias ágeis (Scrum, Kanban) e arquitetura de software.",
  },
  {
    id: "if-goiano",
    degree: "Técnico em Informática para Internet",
    institution: "IF Goiano — Campus Trindade",
    location: "Trindade, GO",
    status: "Concluído · Dez 2024",
    focus: "Desenvolvimento web e mobile com Java, JavaScript, SQL, React, Next.js e React Native.",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  { title: "Introdução a Python (20h)", issuer: "AKCIT / UFG", date: "Set 2026" },
  { title: "Java Development", issuer: "FIAP", date: "2026" },
  { title: "Versionamento com Git e GitHub", issuer: "Danki Code", date: "2025" },
  { title: "Curso de C Completo", issuer: "Danki Code", date: "2025" },
  { title: "Atendimento ao Cliente", issuer: "Sebrae", date: "2025" },
];

export const LANGUAGES = [
  { name: "Português", level: "Nativo" },
  { name: "Inglês", level: "Intermediário · Leitura técnica" },
] as const;
