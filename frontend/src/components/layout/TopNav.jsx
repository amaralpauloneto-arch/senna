import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Bell,
  Bookmark,
  ChevronDown,
  CircleUserRound,
  Clapperboard,
  LogOut,
  MessageSquare,
  Search,
  Settings,
  Users,
} from "lucide-react";
import { Logo } from "../ui/Logo";
import { Avatar } from "../ui/Avatar";
import { useToast } from "../ui/toast-context";
import { useAppActions, useAppState } from "../../store/app-context";
import { cn } from "../../lib/utils";

export function TopNav() {
  const [openMenu, setOpenMenu] = useState(null); // "notifications" | "profile" | null
  const [query, setQuery] = useState("");
  const { user, notifications, conversations } = useAppState();
  const { markAllNotificationsRead } = useAppActions();
  const toast = useToast();
  const navigate = useNavigate();

  const unread = notifications.filter((item) => item.unread).length;
  const unreadMessages = conversations.reduce(
    (total, item) => total + (item.unread ?? 0),
    0,
  );

  const close = () => setOpenMenu(null);

  useEffect(() => {
    if (!openMenu) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [openMenu]);

  const submitSearch = (event) => {
    event.preventDefault();
    if (!query.trim()) return;
    navigate(`/rede?q=${encodeURIComponent(query.trim())}`);
    setQuery("");
  };

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-cream/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-[1240px] items-center gap-2 px-4 sm:px-6">
        {/* Esquerda: Logo + busca global */}
        <div className="flex items-center gap-4 shrink-0 lg:mr-auto">
          <Link to="/" aria-label="S — início" className="shrink-0">
            <Logo size={34} showWordmark />
          </Link>

          <form onSubmit={submitSearch} className="relative hidden w-80 lg:block xl:w-96">
            <Search
              size={16}
              className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted"
            />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Busca"
              aria-label="Busca global"
              className="h-9 w-full rounded-lg border border-transparent bg-white/80 pr-3 pl-9 text-sm text-ink placeholder:text-muted/80 focus:border-brand-300 focus:bg-white focus:outline-none"
            />
          </form>
        </div>

        {/* Centro: não usado (busca fica à esquerda no LinkedIn, mantendo aqui) */}
        <div className="hidden flex-1" />

        {/* Direita: ícones de ação + perfil */}
        <div className="ml-auto flex items-center gap-1">
          <Link
            to="/rede"
            aria-label="Minha rede"
            className="hidden size-9 items-center justify-center rounded-full text-muted transition hover:bg-brand-50 hover:text-brand-700 md:inline-flex"
          >
            <Users size={19} />
          </Link>

          <Link
            to="/videos"
            aria-label="Vídeos"
            className="hidden size-9 items-center justify-center rounded-full text-muted transition hover:bg-brand-50 hover:text-brand-700 md:inline-flex"
          >
            <Clapperboard size={19} />
          </Link>

          <Link
            to="/salvos"
            aria-label="Itens salvos"
            className="hidden size-9 items-center justify-center rounded-full text-muted transition hover:bg-brand-50 hover:text-brand-700 md:inline-flex"
          >
            <Bookmark size={19} />
          </Link>

          <Link
            to="/mensagens"
            aria-label="Mensagens"
            className={cn(
              "relative flex w-[68px] flex-col items-center gap-1 rounded-lg py-2 transition",
              openMenu === "notifications"
                ? "text-brand-700"
                : "text-muted hover:bg-brand-50 hover:text-brand-700",
            )}
          >
            <span className="relative">
              <MessageSquare size={20} strokeWidth={1.8} />
              {unreadMessages > 0 && (
                <span className="absolute -top-1.5 -right-2 grid min-w-4 place-items-center rounded-full bg-brand-600 px-1 text-[9px] leading-4 font-bold text-cream">
                  {unreadMessages}
                </span>
              )}
            </span>
            <span className="text-[11px] font-semibold">Mensagens</span>
          </Link>

          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === "notifications" ? null : "notifications")}
              className={cn(
                "relative flex w-[68px] flex-col items-center gap-1 rounded-lg py-2 transition",
                openMenu === "notifications"
                  ? "text-brand-700"
                  : "text-muted hover:bg-brand-50 hover:text-brand-700",
              )}
            >
              <span className="relative">
                <Bell size={20} strokeWidth={1.8} />
                {unread > 0 && (
                  <span className="absolute -top-1.5 -right-2 grid min-w-4 place-items-center rounded-full bg-brand-600 px-1 text-[9px] leading-4 font-bold text-cream">
                    {unread}
                  </span>
                )}
              </span>
              <span className="text-[11px] font-semibold">Alertas</span>
            </button>

            {openMenu === "notifications" && (
              <>
                <div className="fixed inset-0 z-10" onClick={close} aria-hidden="true" />
                <div className="rise absolute top-[calc(100%+14px)] right-0 z-20 w-[340px] overflow-hidden rounded-2xl border border-line bg-white shadow-pop">
                  <div className="flex items-center justify-between border-b border-line px-4 py-3">
                    <h3 className="font-display text-base font-semibold">Notificações</h3>
                    <button
                      type="button"
                      onClick={() => {
                        markAllNotificationsRead();
                        toast("Notificações marcadas como lidas");
                      }}
                      className="cursor-pointer text-xs font-semibold text-brand-700 hover:underline"
                    >
                      Marcar como lidas
                    </button>
                  </div>
                  <ul className="max-h-80 overflow-y-auto">
                    {notifications.map((item) => (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={close}
                          className={cn(
                            "flex w-full cursor-pointer items-start gap-3 px-4 py-3 text-left transition hover:bg-brand-50/70",
                            item.unread && "bg-brand-50/40",
                          )}
                        >
                          <Avatar name={item.name} seed={item.avatarSeed} size={36} />
                          <span className="min-w-0">
                            <span className="block text-[13px] leading-snug text-ink-soft">
                              <strong className="font-semibold text-ink">{item.name}</strong>{" "}
                              {item.text}
                            </span>
                            <span className="mt-0.5 block text-[11px] text-muted">{item.time}</span>
                          </span>
                          {item.unread && (
                            <span className="mt-1.5 size-2 shrink-0 rounded-full bg-brand-500" />
                          )}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </>
            )}
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === "profile" ? null : "profile")}
              className="flex cursor-pointer items-center gap-1 rounded-full p-0.5 transition hover:opacity-90"
              aria-label="Menu da conta"
            >
              <Avatar name={user.name} seed={user.avatarSeed} size={34} />
              <ChevronDown size={14} className="hidden text-muted sm:block" />
            </button>

            {openMenu === "profile" && (
              <>
                <div className="fixed inset-0 z-10" onClick={close} aria-hidden="true" />
                <div className="rise absolute top-[calc(100%+10px)] right-0 z-20 w-64 overflow-hidden rounded-2xl border border-line bg-white shadow-pop">
                  <div className="flex items-center gap-3 border-b border-line px-4 py-3.5">
                    <Avatar name={user.name} seed={user.avatarSeed} size={44} />
                    <div className="min-w-0">
                      <p className="truncate font-semibold text-ink">{user.name}</p>
                      <p className="truncate text-xs text-muted">{user.email}</p>
                    </div>
                  </div>
                  <div className="p-2">
                    <Link
                      to="/perfil"
                      onClick={close}
                      className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-ink-soft transition hover:bg-brand-50 hover:text-brand-700"
                    >
                      <CircleUserRound size={17} /> Meu perfil
                    </Link>
                    <Link
                      to="/configuracoes"
                      onClick={close}
                      className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-ink-soft transition hover:bg-brand-50 hover:text-brand-700"
                    >
                      <Settings size={17} /> Configurações
                    </Link>
                    <Link
                      to="/login"
                      onClick={close}
                      className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-ink-soft transition hover:bg-brand-50 hover:text-brand-700"
                    >
                      <LogOut size={17} /> Sair
                    </Link>
                  </div>
                </div>
              </>
            )}
          </div>

          <Link
            to="/mensagens"
            aria-label="Mensagens"
            className="inline-flex size-9 items-center justify-center rounded-full text-muted transition hover:bg-brand-50 hover:text-brand-700 md:hidden"
          >
            <MessageSquare size={19} />
          </Link>
        </div>
      </div>
    </header>
  );
}
