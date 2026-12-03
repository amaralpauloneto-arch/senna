# S — Rede profissional

Protótipo funcional de uma rede profissional (estilo LinkedIn) construído como front-end de produto.
Interface em português, com identidade visual própria em tons de marrom, creme e âmbar.

![Feed da rede S](frontend/docs/feed.png)

## Sobre o projeto

O **S** é um protótipo de rede social profissional feito para estudo de engenharia de software.
Todo o comportamento de produto (publicações, curtidas, conexões, eventos, vídeos, mensagens e
configurações) funciona no navegador, sem back-end: os dados vêm de `frontend/src/data/mock.js`
e o estado do usuário é persistido em `localStorage`.

## Estrutura do repositório

```
.
├─ frontend/              Aplicação React + Vite (produto principal)
│  ├─ src/                Código-fonte (componentes, páginas, store, dados)
│  ├─ public/             Assets estáticos (logo, favicon)
│  └─ docs/               Capturas de tela
├─ Indentidade visual/    Referências visuais e assets da marca
└─ cadastro.html          Protótipo estático da tela de cadastro
```

A documentação detalhada da aplicação (rotas, arquitetura e decisões de interface) está em
[`frontend/README.md`](frontend/README.md).

## Requisitos

- **Node.js 20.19+** ou **22.12+** (exigência do Vite 8)
- npm 10+

## Como rodar

```bash
cd frontend
npm install
npm run dev
```

A aplicação sobe em **http://localhost:5173**.

### Scripts disponíveis

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento com hot reload |
| `npm run build` | Gera o build de produção em `dist/` |
| `npm run preview` | Serve localmente o build de produção |
| `npm run lint` | Executa o Oxlint |

## Funcionalidades

| Área | Rota | O que faz |
| --- | --- | --- |
| Feed | `/` | Publicação, curtidas, comentários, enquetes, tags e feed "Seguindo" |
| Perfil | `/perfil`, `/perfil/:id` | Perfil próprio e de outras pessoas, com experiência, formação, competências e destaques |
| Rede | `/rede` | Sugestões, convites pendentes, conexões, busca e filtros por área |
| Shows | `/eventos` | Busca, filtros, confirmação de presença e eventos salvos |
| Vídeos | `/videos` | Aulas, músicas e eventos em vídeo, busca, curtidas, salvos e player |
| Mensagens | `/mensagens` | Lista de conversas, envio de mensagens e estado online |
| Itens salvos | `/salvos` | Publicações, eventos e vídeos guardados pelo usuário |
| Configurações | `/configuracoes` | Edição de perfil, preferências e conta |
| Sobre | `/sobre` | Sobre, acessibilidade, central de ajuda, privacidade e termos |
| Auth | `/login`, `/cadastro` | Login, cadastro e validação de formulário |

## Stack

- **React 19** + **React Router 7** — componentes e navegação client-side
- **Vite 8** — bundler e dev server
- **Tailwind CSS 4** — estilos via `@tailwindcss/vite`, com tokens em `@theme`
- **Lucide React** — ícones
- **Oxlint** — lint
- **@fontsource** — fontes Fraunces (display) e Plus Jakarta Sans (texto)

## Deploy (GitHub Pages)

O site é publicado automaticamente em **https://amaralpauloneto-arch.github.io/senna/** a cada
push na branch `main`, pelo workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).

Como funciona:

1. O workflow instala as dependências e roda `npm run build` dentro de `frontend/`.
2. O Vite gera o build com `base: "/senna/"` (definido em `frontend/vite.config.js`).
3. O script de build copia `dist/index.html` para `dist/404.html`, servindo de fallback para
   rotas diretas do React Router (ex.: `/senna/perfil`).
4. O artefato `frontend/dist` é publicado pelo GitHub Pages.

O `base` e o nome do repositório precisam coincidir. Se o repositório for renomeado, atualize
`base` em `frontend/vite.config.js`.

## Estado do projeto

Protótipo completo de front-end, **sem back-end**. Os dados são fictícios e as interações que
dependem de servidor (login social, upload de mídia, analytics, envio de e-mail) aparecem como
mensagens explicativas na interface.
