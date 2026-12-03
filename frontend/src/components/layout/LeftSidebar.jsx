import { Link, NavLink } from "react-router-dom";
import {
  Calendar,
  Clapperboard,
  Compass,
  Home,
  MessageSquare,
  UserRound,
  Users,
} from "lucide-react";
import { LogoMark } from "../ui/Logo";
import { Avatar } from "../ui/Avatar";
import { useAppState } from "../../store/app-context";
import { cn } from "../../lib/utils";

const NAV_ITEMS = [
  { to: "/", label: "Início", icon: Home, end: true },
  { to: "/rede", label: "Rede", icon: Users, badge: 2 },
  { to: "/eventos", label: "Shows", icon: Calendar },
  { to: "/videos", label: "Vídeos", icon: Clapperboard },
  { to: "/mensagens", label: "Mensagens", icon: MessageSquare, badge: 2 },
  { to: "/perfil", label: "Eu", icon: UserRound },
];

export function LeftSidebar() {
  const { user } = useAppState();

  return (
    <aside className="hidden flex-col items-center gap-1 pt-2 lg:flex lg:w-[64px] lg:flex-shrink-0">
      <div className="flex flex-col items-center gap-6 pt-1 pb-4">
        <Link to="/" className="flex flex-col items-center gap-1.5">
          <LogoMark size={32} />
          <span className="font-display text-xs font-semibold tracking-tight text-ink">
            S
          </span>
        </Link>

        <nav className="flex flex-col gap-0.5 w-full">
          {NAV_ITEMS.map(({ to, label, icon: Icon, badge, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                cn(
                  "flex w-full flex-col items-center gap-1.5 rounded-full px-2 py-2 transition",
                  isActive
                    ? "bg-brand-600/10 text-brand-700"
                    : "text-muted hover:bg-brand-50 hover:text-brand-700",
                )
              }
            >
              {({ isActive }) => (
                <>
                  <span className="relative flex size-9 items-center justify-center">
                    <Icon size={20} strokeWidth={isActive ? 2.2 : 1.8} />
                    {badge ? (
                      <span className="absolute -top-1 -right-1 size-2.5 rounded-full bg-brand-600 ring-2 ring-white" />
                    ) : null}
                  </span>
                  <span className="text-[10px] font-semibold">{label}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="flex flex-col items-center gap-1 pb-2 w-full border-t border-line/60 pt-2">
        <button
          type="button"
          className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-2 py-2 text-left transition hover:bg-brand-50 hover:text-brand-700"
        >
          <Avatar name={user.name} seed={user.avatarSeed} size={32} ring />
          <span className="truncate text-xs font-semibold text-ink">{user.name.split(" ")[0]}</span>
        </button>
        <div className="flex w-full items-center justify-center gap-2 rounded-full px-2 py-1.5">
          <Compass size={16} className="text-muted" />
          <span className="text-[10px] font-semibold text-muted">Explorar</span>
        </div>
      </div>
    </aside>
  );
}
