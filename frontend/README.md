# S · Rede profissional

Protótipo funcional de uma rede profissional (LinkedIn) construído como front-end de produto.
Interface em português, com identidade visual própria em tons de marrom, creme e âmbar.

![Feed da rede S](docs/feed.png)

## O que existe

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

- **React 19** + **React Router 7** (roteamento e navegação client-side)
- **Vite 8** (bundler e dev server)
- **Tailwind CSS 4** (via `@tailwindcss/vite`, com tokens em `@theme`)
- **Lucide React** (ícones)
- **Oxlint** (lint)

Tipografia: **Fraunces** (display) e **Plus Jakarta Sans** (texto), servidas via `@fontsource`.

## Como rodar

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # gera dist/
npm run preview  # serve o build de produção
npm run lint     # oxlint
```

## Arquitetura

```
src/
├─ components/
│  ├─ feed/      Composer, PostCard, FeedSidebar, TrendsCard
│  ├─ layout/    AppShell, TopNav, MobileNav, AuthLayout, SiteFooter
│  ├─ people/    PersonCard, PersonRow, PeopleSuggestions, ConnectButton
│  ├─ videos/    VideoCard, VideoModal, VideoPoster, video-meta
│  └─ ui/        Button, Avatar, Artwork, Logo, Segmented, Switch, Toast
├─ data/
│  └─ mock.js    dados de demonstração (pessoas, posts, eventos, vídeos, mensagens)
├─ lib/
│  └─ utils.js   cn, initials, formatNumber, pluralize
├─ pages/        uma página por rota
└─ store/
   ├─ AppStore.jsx    provider + reducer + persistência
   └─ app-context.js  contexto e hooks (useAppState, useAppActions…)
```

### Estado compartilhado

O ponto central do protótipo é o `store/AppStore.jsx`: um reducer com `localStorage` como
persistência. Ele é a **fonte única de verdade** para tudo que o usuário faz na aplicação.

```
conexões · convites enviados · convites recebidos
itens salvos (publicações, eventos e vídeos) · curtidas · candidaturas
vídeos curtidos · publicações criadas · mensagens · notificações lidas
perfil editado · preferências
```

Consequência prática: salvar um vídeo em `/videos` faz ele aparecer em `/salvos`; aceitar um
convite move a pessoa para a aba Conexões e para o feed "Seguindo"; editar o perfil em
`/configuracoes` altera o `/perfil` — tudo sincronizado, inclusive após recarregar a página.

O reducer é a fronteira de troca com o back-end: basta substituir `data/mock.js` por chamadas
de API com o mesmo formato de dados.

### Decisões de interface

- **Ilustrações em SVG como fallback** — `components/ui/Artwork.jsx` gera as capas localmente;
  os vídeos usam mídia do Mixkit e mantêm a arte local se a rede falhar.
- **Identidade visual** definida por tokens em `src/index.css` (`--color-brand-*`,
  `--color-cream`, `--color-ink`), sem valores de cor soltos pelas páginas.
- **Acessibilidade** — foco visível, rótulos `aria-label` nos botões de ícone, menus que
  fecham com `Esc`, navegação por teclado nos cards e `prefers-reduced-motion` respeitado
  nas animações de entrada.

## Estado atual

Protótipo completo de front-end, **sem back-end**: todos os dados são fictícios e ficam
apenas no navegador. As interações que ainda dependem de servidor (login social, upload de
mídia, relatórios de analytics, envio de e-mail) aparecem como mensagens explicativas na
interface.
