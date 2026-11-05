import { Link } from "react-router-dom";
import {
  Bookmark,
  BriefcaseBusiness,
  ChevronRight,
  Eye,
  MessageSquare,
  Settings,
  Sparkles,
  UserRound,
  Users,
} from "lucide-react";
import { Artwork } from "../ui/Artwork";
import { Avatar } from "../ui/Avatar";
import { Button } from "../ui/Button";
import { useAppState } from "../../store/app-context";
import { formatNumber } from "../../lib/utils";

const SHORTCUTS = [
  { label: "Meu perfil", to: "/perfil", icon: UserRound },
  { label: "Itens salvos", to: "/salvos", icon: Bookmark },
  { label: "Vagas", to: "/vagas", icon: BriefcaseBusiness },
  { label: "Mensagens", to: "/mensagens", icon: MessageSquare },
  { label: "Configurações", to: "/configuracoes", icon: Settings },
];

export function FeedSidebar() {
  const { user } = useAppState();

  return (
    <aside className="sticky top-20 hidden space-y-3 lg:block">
      <section className="card overflow-hidden">
        <Artwork variant="cover" className="h-14" />

        <div className="px-4 pb-4">
          <Link to="/perfil" className="-mt-7 block w-fit">
            <Avatar name={user.name} seed={user.avatarSeed} size={56} ring />
          </Link>

          <Link
            to="/perfil"
            className="mt-2 block font-display text-base leading-tight font-semibold tracking-tight text-ink transition hover:text-brand-700"
          >
            {user.name}
          </Link>
          <p className="mt-1 text-xs leading-snug text-muted">{user.headline}</p>

          <nav className="mt-4 space-y-0.5 border-t border-line/70 pt-2">
            <Link
              to="/perfil"
              className="group flex items-center justify-between rounded-lg px-2 py-2 transition hover:bg-brand-50/60"
            >
              <span className="flex items-center gap-2 text-xs font-medium text-ink-soft">
                <Users size={14} className="text-brand-600" /> Conexões
              </span>
              <span className="text-xs font-bold text-brand-700">
                {formatNumber(user.connections)}
              </span>
            </Link>
            <Link
              to="/perfil"
              className="group flex items-center justify-between rounded-lg px-2 py-2 transition hover:bg-brand-50/60"
            >
              <span className="flex items-center gap-2 text-xs font-medium text-ink-soft">
                <Eye size={14} className="text-brand-600" /> Visitas ao perfil
              </span>
              <span className="text-xs font-bold text-brand-700">
                {formatNumber(user.profileViews)}
              </span>
            </Link>
          </nav>

          <Link
            to="/perfil"
            className="mt-1 flex items-center justify-between rounded-lg px-2 py-2 text-xs font-semibold text-brand-700 transition hover:bg-brand-50/60"
          >
            Ver perfil completo
            <ChevronRight size={14} />
          </Link>
        </div>
      </section>

      <section className="card overflow-hidden">
        <p className="px-4 pt-3.5 pb-1.5 text-[10px] font-bold tracking-[0.14em] text-muted uppercase">
          Atalhos
        </p>
        <nav className="pb-2">
          {SHORTCUTS.map(({ label, to, icon: Icon }) => (
            <Link
              key={label}
              to={to}
              className="flex items-center gap-2.5 px-4 py-2 text-[13px] font-medium text-ink-soft transition hover:bg-brand-50/60 hover:text-brand-700"
            >
              <Icon size={16} className="text-muted" />
              {label}
            </Link>
          ))}
        </nav>
      </section>

      <section className="relative overflow-hidden rounded-2xl bg-ink p-4 text-cream shadow-card">
        <div className="absolute -top-10 -right-8 size-28 rounded-full bg-brand-600/35 blur-2xl" />
        <div className="relative">
          <p className="flex items-center gap-1.5 text-[10px] font-bold tracking-[0.14em] text-brand-200 uppercase">
            <Sparkles size={12} /> S Premium
          </p>
          <h3 className="mt-2 font-display text-lg leading-snug font-semibold">
            Descubra quem visitou seu perfil
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-cream/65">
            Veja as últimas 90 dias, apareça nas buscas e acompanhe o desempenho dos seus conteúdos.
          </p>
          <Button size="sm" variant="soft" className="mt-3 w-full">
            Conhecer o Premium
          </Button>
        </div>
      </section>
    </aside>
  );
}
