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

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  bullets: string[];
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
  location: "Goiânia, GO",
  availability: "Tenho disponibilidade para trabalho remoto no Brasil e para vagas presenciais ou híbridas em Goiânia.",
  email: "marcosvgp14@gmail.com",
  phone: "(62) 99341-6607",
  linkedin: "https://www.linkedin.com/in/marcos-vinicius-306151275",
  github: "https://github.com/vnz1nx",
  instagram: "https://www.instagram.com/opiedade_/",
  whatsapp: "https://wa.me/5562993416607",
  zoetik: "https://www.zoetik.com.br/",
  zoetikInstagram: "https://www.instagram.com/zoetik.br/",
} as const;

export const PRACTICE_TABS: PracticeTab[] = [
  {
    id: "dados",
    label: "Migração & SQL",
    summary:
      "Em uma migração de dados, como descubro se alguma atividade ficou sem usuário? Uso uma consulta como esta para encontrar os vínculos que se perderam.",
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
    artifactBody: `-- Atividades sem um usuário correspondente
SELECT a.id, a.usuario_id
FROM historico_atividades AS a
LEFT JOIN usuarios AS u
  ON u.id = a.usuario_id
WHERE u.id IS NULL;`,
  },
  {
    id: "erp",
    label: "Suporte ERP & QA",
    summary:
      "No suporte, eu acompanhava o problema com o cliente, registrava os passos e testava a correção antes de liberar a nova versão.",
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
      "No projeto de cadastro em Java, separei as regras de negócio, as consultas e a tela. Assim consigo mudar uma página sem reescrever o acesso ao banco.",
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

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "metaprime-dba",
    role: "Desenvolvedor júnior · Migração de dados",
    company: "Metaprime Sistemas",
    location: "Goiânia, GO",
    period: "Ago 2025 — Fev 2026",
    bullets: [
      "Migração de dados e validação de integridade das informações em sistemas de clientes utilizando PostgreSQL e MySQL.",
      "Otimização e ajuste de consultas SQL para sustentar rotinas de produção com confiabilidade.",
      "Suporte a ambientes de produção em Linux (Ubuntu), monitoramento contínuo e versionamento com Git.",
    ],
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
