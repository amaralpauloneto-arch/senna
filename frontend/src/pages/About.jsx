import { Link } from "react-router-dom";
import {
  Accessibility,
  HelpCircle,
  Lock,
  ScrollText,
  Sparkles,
} from "lucide-react";
import { Button } from "../components/ui/Button";
import { SiteFooter } from "../components/layout/SiteFooter";

const SECTIONS = [
  {
    id: "sobre",
    icon: Sparkles,
    title: "Sobre a Rede do Músico",
    body: [
      "A Rede do Músico é uma rede construída como protótipo de produto: um espaço para músicos divulgarem suas músicas, anunciar eventos e oferecer aulas de música, encontrando outros artistas e oportunidades de apresentação.",
      "Este protótipo roda inteiramente no navegador, com dados fictícios e sem conexão com servidores. Todas as interações — conexões, publicações, itens salvos e mensagens — ficam salvas no seu próprio dispositivo.",
    ],
  },
  {
    id: "acessibilidade",
    icon: Accessibility,
    title: "Acessibilidade",
    body: [
      "Cuidamos de contraste, hierarquia tipográfica e navegação por teclado em toda a interface. Menus e painéis abrem e fecham com a tecla Esc, e todos os controles têm rótulos acessíveis.",
      "Se você encontrar algo que atrapalhe o uso, avise — correções de acessibilidade são prioridade sobre novas funcionalidades.",
    ],
  },
  {
    id: "ajuda",
    icon: HelpCircle,
    title: "Central de ajuda",
    body: [
      "Para buscar pessoas: use o campo de busca no topo da tela e pressione Enter — o resultado abre a sua rede já filtrado.",
      "Para guardar algo: use o marcador nos eventos ou o menu ··· das publicações. Tudo aparece na aba Itens salvos.",
      "Para conectar-se: o botão Conectar vira Pendente assim que o convite é enviado, e volta a Conectado quando a conexão é aceita.",
    ],
  },
  {
    id: "privacidade",
    icon: Lock,
    title: "Privacidade",
    body: [
      "Nenhum dado deste protótipo é enviado para servidores. O estado da aplicação é gravado apenas no localStorage do navegador e pode ser apagado a qualquer momento em Configurações › Conta › Restaurar.",
      "Recrutadores veem apenas as informações que você decide exibir, controladas em Configurações › Preferências.",
    ],
  },
  {
    id: "termos",
    icon: ScrollText,
    title: "Termos de uso",
    body: [
      "Este é um projeto de demonstração com dados fictícios. As pessoas, artistas, eventos e publicações não são reais e não devem ser tratadas como ofertas de shows.",
      "O uso da interface segue as boas práticas de uma rede profissional: publicar com clareza, respeitar o tempo de quem responde e não usar a plataforma para spam.",
    ],
  },
];

export function About() {
  return (
    <div className="mx-auto max-w-[860px] space-y-4">
      <header className="card overflow-hidden">
        <div className="relative bg-ink px-5 py-7 text-cream sm:px-8">
          <div className="absolute -top-20 right-8 size-52 rounded-full bg-brand-600/40 blur-3xl" />
          <div className="relative">
            <p className="flex items-center gap-1.5 text-[10px] font-bold tracking-[0.18em] text-brand-200 uppercase">
              <Sparkles size={12} /> Rede de músicos
            </p>
            <h1 className="mt-2 font-display text-[2.1rem] leading-tight font-semibold tracking-tight">
              Rede do Músico — feita para quem faz música
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-cream/65">
              Um protótipo completo para músicos: feed, rede de conexões, eventos, mensagens,
              perfil e biblioteca de itens salvos.
            </p>
          </div>
        </div>
      </header>

      <nav className="card no-scrollbar sticky top-16 z-30 flex gap-1 overflow-x-auto p-1.5">
        {SECTIONS.map((section) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            className="shrink-0 rounded-full px-3.5 py-1.5 text-[11.5px] font-semibold text-muted transition hover:bg-brand-50 hover:text-brand-700"
          >
            {section.title}
          </a>
        ))}
      </nav>

      <div className="space-y-3.5">
        {SECTIONS.map(({ id, icon: Icon, title, body }) => (
          <section key={id} id={id} className="card scroll-mt-36 p-5 sm:p-6">
            <header className="mb-3 flex items-center gap-2.5">
              <span className="grid size-9 place-items-center rounded-xl bg-brand-50 text-brand-700">
                <Icon size={17} />
              </span>
              <h2 className="font-display text-xl leading-tight font-semibold tracking-tight text-ink">
                {title}
              </h2>
            </header>
            {body.map((paragraph) => (
              <p
                key={paragraph}
                className="mt-2 text-[13.5px] leading-relaxed text-ink-soft"
              >
                {paragraph}
              </p>
            ))}
          </section>
        ))}
      </div>

      <div className="card flex flex-wrap items-center justify-between gap-4 p-5 sm:p-6">
        <div>
          <p className="font-display text-lg font-semibold tracking-tight text-ink">
            Pronto para explorar?
          </p>
          <p className="mt-0.5 text-sm text-muted">
            Volte ao feed e comece pela publicação sobre lançamentos musicais.
          </p>
        </div>
        <Button as={Link} to="/" size="md">
          Ir para o feed
        </Button>
      </div>

      <SiteFooter />
    </div>
  );
}
