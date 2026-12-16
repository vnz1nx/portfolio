# Portfólio Profissional — Marcos Vinicius

**Demo online:** [painel-profissional-2-0.vercel.app](https://painel-profissional-2-0.vercel.app)

![Preview de portfolio](./docs/preview.png)

| Laboratório Prático SQL & ERP | Vitrine de Projetos com Galeria |
| :---: | :---: |
| ![Laboratório Prático](./docs/preview-2.png) | ![Projetos Selecionados](./docs/preview-3.png) |

Site pessoal de apresentação profissional focado em **Desenvolvimento Full-Stack Júnior — TypeScript, React, Java & SQL (PostgreSQL/MySQL)**.

## O que é

Aplicação web SPA (Single Page Application) desenvolvida em **React + TypeScript + Tailwind CSS + shadcn/ui**, estruturada para apresentar trajetória profissional, laboratório prático de habilidades técnicas, projetos selecionados, formação acadêmica e canais diretos de contato.

## Qual necessidade atende

Currículos em PDF limitam a visualização de entregas práticas, código e contexto técnico. Este portfólio foi criado para reunir em um único endereço responsivo, rápido e acessível a visão completa do meu trabalho com **PostgreSQL/MySQL, migração de dados, suporte a ERP e desenvolvimento full-stack**, facilitando a avaliação técnica por recrutadores e equipes de engenharia.

## O que oferece

- **Apresentação e navegação inteligente (`Hero`, `Nav`, `useNavScroll`):** destaque da seção ativa durante o scroll, link de acessibilidade (*pular para conteúdo principal*) e resumo direto de atuação e disponibilidade.
- **Laboratório de Prática (`PracticeLab`):** abas interativas demonstrando rotinas reais de **Migração & SQL**, **Suporte ERP & QA** e desenvolvimento, acompanhadas de artefatos técnicos (como scripts SQL de validação de integridade referencial).
- **Vitrine de Projetos (`Portfolio`):** cards detalhados com contexto, período, destaques técnicos, stack e links para código/demo.
- **Experiência e Formação (`Experience`, `Education`):** histórico profissional estruturado, graduação em Engenharia de Software, formação técnica e certificações.
- **Contato direto (`Contact`, `Footer`):** links rápidos para e-mail, LinkedIn e GitHub.
- **Dados centralizados (`src/data/profile.ts`):** todo o conteúdo textual e de projetos fica isolado em um único módulo tipado para manutenção rápida.

## Como usar

### Requisitos
- **Node.js 18+** e **npm**

### Instalação e execução local
```bash
# 1. Clonar o repositório
git clone https://github.com/vnz1nx/portfolio.git
cd portfolio

# 2. Instalar dependências
npm install

# 3. Iniciar servidor de desenvolvimento (Vite)
npm run dev
```

### Build de produção e lint
```bash
# Gerar build otimizado em dist/
npm run build

# Visualizar build localmente
npm run preview

# Executar linter
npm run lint
```

### Stack principal
- **Front-end:** React 18, TypeScript, Vite (SWC)
- **Estilização & UI:** Tailwind CSS, shadcn/ui (Radix UI), Lucide Icons
- **Qualidade:** ESLint, TypeScript

## Decisões Técnicas & Aprendizados

- **Conteúdo desacoplado da apresentação (`src/data/profile.ts`):** projetos, experiências, formação e abas do laboratório prático são tipados com TypeScript para evitar divergência de links e facilitar atualizações rápidas.
- **Laboratório prático com artefatos reais (`PracticeLab`):** em vez de barras de progresso subjetivas ("Java 80%"), o portfólio mostra rotinas reais de SQL/migração, homologação ERP e arquitetura MVC.
- **Performance e acessibilidade:** build estático com Vite + SWC, link *skip-to-content*, hierarquia semântica e validação de build via GitHub Actions.

---

## Propriedade Intelectual e Direitos Autorais

**Copyright © 2026 Marcos Vinicius Goncalves Piedade (vnz1nxz). Todos os direitos reservados.**

Todo o código-fonte, arquitetura, design, interface e ativos originais deste projeto são de propriedade intelectual exclusiva de **Marcos Vinicius Goncalves Piedade (vnz1nxz)**. É proibida a cópia, redistribuição, modificação ou uso comercial/não comercial por terceiros sem autorização prévia e por escrito do titular. Consulte o arquivo [LICENSE](./LICENSE) para os termos completos.
