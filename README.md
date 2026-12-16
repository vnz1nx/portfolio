# O Piedade · Portfólio de Marcos Piedade

[Site](https://painel-profissional-2-0.vercel.app/) · [Zoetik](https://www.zoetik.com.br/) · [Instagram](https://www.instagram.com/opiedade_/) · [LinkedIn](https://www.linkedin.com/in/marcos-vinicius-306151275)

![Capa de O Piedade com a gravura de Marcos de frente e de camisa branca](./docs/preview.png)

| Minha história | Projetos |
| :---: | :---: |
| ![Fotos e publicação sobre avivamento](./docs/preview-2.png) | ![Projetos em destaque com galeria de telas](./docs/preview-3.png) |

Uma foto de uma apresentação na igreja me fez pensar em 1905. Dela veio a ideia de montar meu portfólio como um jornal ilustrado.

Este é o meu espaço para contar um pouco da vida em Goiânia, da fé e da criação de sites na Zoetik. Reuni também sete projetos de software, com o problema que motivou cada um, o funcionamento e as decisões de implementação.

## O que dá para explorar

- O álbum pessoal reúne quatro retratos. As publicações da seção Sobre mim e da Zoetik abrem diretamente no Instagram.
- As galerias dos projetos têm 22 telas com legendas e ampliação. Use as setas para trocar de imagem e Escape para sair da ampliação ou fechar a ficha.
- A trajetória reúne experiência, formação e exemplos de migração SQL, suporte a ERP e desenvolvimento em Java.

## Desenvolvimento

O projeto usa React, TypeScript, Vite, Tailwind e Radix Dialog. Com Node.js 20 ou superior e npm, execute os comandos na raiz do projeto.

```sh
npm ci
npm run dev
```

### Verificações e prévia de produção

```sh
npm run lint
npx tsc -p tsconfig.app.json --noEmit
npm run build
npm run preview
```

O build estático fica em `dist/`. A integração contínua executa o build no GitHub Actions.

## Onde atualizar

| Conteúdo | Arquivo ou pasta |
| --- | --- |
| Contato, trajetória e exemplos técnicos | `src/data/profile.ts` |
| Projetos, repositórios e legendas | `src/data/projects.ts` |
| Capa, álbum, história e Zoetik | `src/components/Masthead.tsx`, `Hero.tsx`, `About.tsx` e `Zoetik.tsx` |
| Fotos e telas em WebP | `public/album/` e `public/projetos/` |
| Fontes locais e respectivas licenças | `public/fonts/` |
| Tipografia, cores e responsividade | `src/index.css` |

## Autoria

Usei IA para trocar a camiseta por uma camisa branca e transformar meu retrato de frente na gravura da capa. A ilustração da máquina de escrever também foi gerada com IA. [Veja as referências e os prompts](./docs/gravuras.md).

Copyright © 2026 Marcos Vinicius Gonçalves Piedade (vnz1nxz). O código segue a [licença MIT](./LICENSE). Fotografias, ilustrações, marcas e materiais exibidos nas capturas pertencem aos respectivos titulares. Consulte os [termos de uso](./TERMS_OF_USE.md) e o [canal de segurança](./SECURITY.md).
