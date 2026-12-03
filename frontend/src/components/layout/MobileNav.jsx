import { NavLink } from "react-router-dom";
import { Calendar, Clapperboard, Home, MessageSquare, UserRound, Users } from "lucide-react";
import { cn } from "../../lib/utils";

const ITEMS = [
  { to: "/", label: "Início", icon: Home, end: true },
  { to: "/rede", label: "Rede", icon: Users },
  { to: "/eventos", label: "Eventos", icon: Calendar },
  { to: "/videos", label: "Vídeos", icon: Clapperboard },
  { to: "/mensagens", label: "Mensagens", icon: MessageSquare, badge: 2 },
  { to: "/perfil", label: "Perfil", icon: UserRound },
];

export function MobileNav() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-lg md:hidden">
      <ul className="grid grid-cols-6">
        {ITEMS.map(({ to, label, icon: Icon, badge, end }) => (
          <li key={to}>
            <NavLink
              to={to}
              end={end}
              className={({ isActive }) =>
                cn(
                  "relative flex flex-col items-center gap-1 py-2.5 text-[10px] font-semibold transition",
                  isActive ? "text-brand-700" : "text-muted",
                )
              }
            >
              {({ isActive }) => (
                <>
                  <span className="relative">
                    <Icon size={21} strokeWidth={isActive ? 2.2 : 1.8} />
                    {badge ? (
                      <span className="absolute -top-1 -right-1.5 size-2 rounded-full bg-brand-600 ring-2 ring-white" />
                    ) : null}
                  </span>
                  {label}
                  {isActive && (
                    <span className="absolute top-0 h-[3px] w-8 rounded-full bg-brand-600" />
                  )}
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
