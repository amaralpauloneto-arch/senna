import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Image as ImageIcon,
  MessageSquare,
  MoreHorizontal,
  Paperclip,
  Search,
  Send,
  Smile,
  SquarePen,
} from "lucide-react";
import { Avatar } from "../components/ui/Avatar";
import { IconButton } from "../components/ui/Button";
import { useToast } from "../components/ui/toast-context";
import { useAppActions, useAppState } from "../store/app-context";
import { cn, formatNumber } from "../lib/utils";

const now = () =>
  new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });

export function Messages() {
  const { conversations } = useAppState();
  const { sendMessage, markConversationRead } = useAppActions();
  const [activeId, setActiveId] = useState(conversations[0]?.id ?? null);
  const [query, setQuery] = useState("");
  const [draft, setDraft] = useState("");
  const [mobileThread, setMobileThread] = useState(false);
  const endRef = useRef(null);
  const toast = useToast();

  const threads = conversations;
  const active = threads.find((thread) => thread.id === activeId);

  const filtered = threads.filter((thread) => {
    const haystack = `${thread.person.name} ${thread.person.headline} ${thread.preview}`.toLowerCase();
    return haystack.includes(query.trim().toLowerCase());
  });

  const selectThread = (id) => {
    setActiveId(id);
    setMobileThread(true);
    markConversationRead(id);
  };

  const send = (event) => {
    event.preventDefault();
    if (!draft.trim() || !active) return;
    sendMessage(active.id, draft.trim(), now());
    setDraft("");
    window.setTimeout(() => endRef.current?.scrollIntoView({ behavior: "smooth" }), 40);
  };

  return (
    <div className="mx-auto max-w-[1120px] space-y-4">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-[1.8rem] leading-tight font-semibold tracking-tight text-ink">
            Mensagens
          </h1>
          <p className="mt-1 text-sm text-muted">
            {formatNumber(threads.reduce((total, thread) => total + thread.messages.length, 0))}{" "}
            mensagens em {formatNumber(threads.length)} conversas
          </p>
        </div>
        <button
          type="button"
          onClick={() => toast("Nova conversa disponível com o back-end")}
          className="flex cursor-pointer items-center gap-1.5 rounded-xl border border-line-strong bg-white px-3 py-2 text-xs font-semibold text-ink-soft transition hover:border-brand-300 hover:text-brand-700"
        >
          <SquarePen size={14} /> Nova conversa
        </button>
      </header>

      <div className="card grid h-[calc(100dvh-13rem)] min-h-[540px] overflow-hidden md:grid-cols-[300px_minmax(0,1fr)]">
        {/* lista de conversas */}
        <div
          className={cn(
            "flex-col border-line md:flex md:border-r",
            mobileThread ? "hidden" : "flex",
          )}
        >
          <div className="border-b border-line p-3">
            <div className="relative">
              <Search
                size={15}
                className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted"
              />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Buscar conversas"
                aria-label="Buscar conversas"
                className="field h-9 pl-9 text-[12.5px]"
              />
            </div>
          </div>

          <p className="px-4 pt-3 pb-1 text-[10px] font-bold tracking-[0.14em] text-muted uppercase">
            Recentes
          </p>

          <ul className="no-scrollbar flex-1 overflow-y-auto pb-2">
            {filtered.map((thread) => {
              const isActive = thread.id === activeId;
              return (
                <li key={thread.id}>
                  <button
                    type="button"
                    onClick={() => selectThread(thread.id)}
                    className={cn(
                      "flex w-full cursor-pointer items-start gap-2.5 border-l-2 px-4 py-3 text-left transition",
                      isActive
                        ? "border-brand-600 bg-brand-50/70"
                        : "border-transparent hover:bg-cream/70",
                    )}
                  >
                    <Avatar
                      name={thread.person.name}
                      seed={thread.person.avatarSeed}
                      size={40}
                      online={thread.online}
                    />
                    <span className="min-w-0 flex-1">
                      <span className="flex items-baseline justify-between gap-2">
                        <span
                          className={cn(
                            "truncate text-[13px] font-semibold",
                            isActive ? "text-brand-800" : "text-ink",
                          )}
                        >
                          {thread.person.name}
                        </span>
                        <span className="shrink-0 text-[10px] text-muted">{thread.time}</span>
                      </span>
                      <span className="mt-0.5 block truncate text-[11.5px] text-muted">
                        {thread.preview}
                      </span>
                      {thread.unread > 0 && (
                        <span className="mt-1 inline-flex size-4 items-center justify-center rounded-full bg-brand-600 text-[9px] font-bold text-cream">
                          {thread.unread}
                        </span>
                      )}
                    </span>
                  </button>
                </li>
              );
            })}

            {filtered.length === 0 && (
              <li className="px-4 py-8 text-center text-xs text-muted">
                Nenhuma conversa encontrada.
              </li>
            )}
          </ul>

          <div className="border-t border-line p-3">
            <p className="text-[10.5px] leading-relaxed text-muted">
              Suas mensagens são criptografadas. Nenhum dado sai do navegador neste protótipo.
            </p>
          </div>
        </div>

        {/* conversa ativa */}
        <div className={cn("flex-col", mobileThread ? "flex" : "hidden md:flex")}>
          {active ? (
            <>
              <header className="flex items-center gap-3 border-b border-line px-4 py-3">
                <button
                  type="button"
                  onClick={() => setMobileThread(false)}
                  className="cursor-pointer rounded-full p-1 text-muted transition hover:bg-brand-50 hover:text-brand-700 md:hidden"
                  aria-label="Voltar para as conversas"
                >
                  <ArrowLeft size={18} />
                </button>
                <Link to="/rede">
                  <Avatar
                    name={active.person.name}
                    seed={active.person.avatarSeed}
                    size={40}
                    online={active.online}
                  />
                </Link>
                <div className="min-w-0 flex-1">
                  <Link
                    to="/rede"
                    className="flex items-center gap-1.5 truncate text-[13.5px] font-semibold text-ink hover:text-brand-700"
                  >
                    {active.person.name}
                  </Link>
                  <p className="truncate text-[11px] text-muted">
                    {active.online ? (
                      <span className="font-medium text-[#3f8f5a]">Online agora</span>
                    ) : (
                      active.person.headline
                    )}
                  </p>
                </div>
                <IconButton label="Mais opções" onClick={() => toast("Opções da conversa em breve")}>
                  <MoreHorizontal size={17} />
                </IconButton>
              </header>

              <div className="flex-1 space-y-3 overflow-y-auto bg-cream/50 px-4 py-4">
                <div className="flex items-center gap-3">
                  <span className="h-px flex-1 bg-line" />
                  <span className="text-[10px] font-semibold tracking-wide text-muted uppercase">
                    Hoje
                  </span>
                  <span className="h-px flex-1 bg-line" />
                </div>

                {active.messages.map((message, index) => {
                  const mine = message.from === "me";
                  return (
                    <div
                      key={index}
                      className={cn("flex items-end gap-2", mine ? "justify-end" : "justify-start")}
                    >
                      {!mine && (
                        <Avatar
                          name={active.person.name}
                          seed={active.person.avatarSeed}
                          size={26}
                          className="mb-4"
                        />
                      )}
                      <div className={cn("max-w-[78%]", mine && "items-end")}>
                        <div
                          className={cn(
                            "rounded-2xl px-3.5 py-2.5 text-[12.5px] leading-relaxed shadow-sm",
                            mine
                              ? "rounded-br-md bg-brand-600 text-cream"
                              : "rounded-bl-md border border-line bg-white text-ink-soft",
                          )}
                        >
                          {message.text}
                        </div>
                        <p
                          className={cn(
                            "mt-1 text-[10px] text-muted",
                            mine ? "text-right" : "text-left",
                          )}
                        >
                          {message.time}
                          {mine && " · Entregue"}
                        </p>
                      </div>
                    </div>
                  );
                })}
                <div ref={endRef} />
              </div>

              <form
                onSubmit={send}
                className="flex items-end gap-1.5 border-t border-line bg-white px-3 py-2.5"
              >
                <IconButton label="Anexar arquivo" onClick={() => toast("Anexos em breve")}>
                  <Paperclip size={17} />
                </IconButton>
                <IconButton
                  label="Enviar imagem"
                  className="hidden sm:inline-flex"
                  onClick={() => toast("Envio de imagens em breve")}
                >
                  <ImageIcon size={17} />
                </IconButton>
                <input
                  value={draft}
                  onChange={(event) => setDraft(event.target.value)}
                  placeholder={`Mensagem para ${active.person.name.split(" ")[0]}...`}
                  aria-label="Mensagem"
                  className="field h-9 flex-1 rounded-full py-0 text-[12.5px]"
                />
                <IconButton
                  label="Emoji"
                  className="hidden sm:inline-flex"
                  onClick={() => toast("Emojis em breve")}
                >
                  <Smile size={17} />
                </IconButton>
                <button
                  type="submit"
                  disabled={!draft.trim()}
                  className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-full bg-brand-600 text-cream transition hover:bg-brand-700 disabled:opacity-40"
                  aria-label="Enviar mensagem"
                >
                  <Send size={15} />
                </button>
              </form>
            </>
          ) : (
            <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
              <span className="grid size-14 place-items-center rounded-full bg-brand-50 text-brand-700">
                <MessageSquare size={24} />
              </span>
              <p className="mt-3 font-display text-lg font-semibold text-ink">
                Selecione uma conversa
              </p>
              <p className="mt-1 max-w-xs text-sm text-muted">
                Escolha alguém da lista para continuar de onde parou.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
