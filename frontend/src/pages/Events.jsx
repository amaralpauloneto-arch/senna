import { useMemo, useState } from "react";
import {
  Bell,
  Bookmark,
  Calendar,
  ChevronDown,
  MapPin,
  Music,
  Search,
  SlidersHorizontal,
  Sparkles,
  Ticket,
  Users,
  Wallet,
} from "lucide-react";
import { Button, IconButton } from "../components/ui/Button";
import { Segmented } from "../components/ui/Segmented";
import { useToast } from "../components/ui/toast-context";
import { useAppActions, useAppState } from "../store/app-context";
import { cn, formatNumber } from "../lib/utils";

const TONES = {
  brown: "bg-brand-600 text-cream",
  amber: "bg-brand-500 text-cream",
  sand: "bg-brand-200 text-brand-900",
};

const FILTER_GROUPS = [
  {
    id: "model",
    title: "Formato",
    options: ["Presencial", "Online", "Ao ar livre"],
  },
  {
    id: "type",
    title: "Tipo de evento",
    options: ["Show", "DJ Set", "Roda de Samba", "Recital"],
  },
  {
    id: "level",
    title: "Faixa etária",
    options: ["Livre", "14 anos", "16 anos", "18 anos"],
  },
];

function EventCard({ event, rsvped, saved, onRsvp, onSave }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article className="card p-4 transition hover:border-brand-300/80 sm:p-5">
      <div className="flex items-start gap-3.5">
        <span
          className={cn(
            "grid size-12 shrink-0 place-items-center rounded-xl font-display text-sm font-semibold tracking-tight",
            TONES[event.tone],
          )}
        >
          {event.logo}
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <h2 className="font-display text-[1.15rem] leading-tight font-semibold tracking-tight text-ink">
                {event.title}
              </h2>
              <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[12.5px] text-ink-soft">
                <span className="inline-flex items-center gap-1 font-medium">
                  <Music size={12} /> {event.artist}
                </span>
                <span className="text-line-strong">·</span>
                <span className="inline-flex items-center gap-1">
                  <MapPin size={12} /> {event.location}
                </span>
                <span className="text-line-strong">·</span>
                <span>{event.date}</span>
              </p>
            </div>

            <IconButton
              label={saved ? "Remover dos salvos" : "Salvar evento"}
              onClick={() => onSave(event)}
              className={cn("-mt-1 -mr-1", saved && "text-brand-600")}
            >
              <Bookmark size={17} className={saved ? "fill-brand-600" : ""} />
            </IconButton>
          </div>

          <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-2.5 py-1 text-[10.5px] font-semibold text-brand-800">
              <Wallet size={11} /> {event.price}
            </span>
            <span className="rounded-full border border-line px-2.5 py-1 text-[10.5px] font-semibold text-muted">
              {event.model}
            </span>
            <span className="rounded-full border border-line px-2.5 py-1 text-[10.5px] font-semibold text-muted">
              {event.level}
            </span>
          </div>

          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {event.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-cream-deep/70 px-2 py-0.5 text-[10.5px] font-medium text-ink-soft"
              >
                {tag}
              </span>
            ))}
          </div>

          <p className="mt-3 flex items-start gap-1.5 text-[11.5px] text-muted">
            <Users size={12} className="mt-0.5 shrink-0" /> {formatNumber(event.attendees)} esperado
          </p>

          {expanded && (
            <div className="rise mt-3 rounded-xl border border-line/80 bg-cream/40 p-3.5">
              <p className="text-[10px] font-bold tracking-[0.12em] text-brand-700 uppercase">
                Sobre o evento
              </p>
              <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink-soft">{event.description}</p>
              <ul className="mt-2.5 space-y-1">
                {[
                  "Data: " + event.date,
                  "Horário: " + event.time,
                  "Tipo: " + event.type,
                  "Ingressos: " + event.attendees,
                ].map((item) => (
                  <li key={item} className="flex items-center gap-1.5 text-[11.5px] text-muted">
                    <span className="size-1 rounded-full bg-brand-400" /> {item}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-3.5 flex flex-wrap items-center gap-2">
            {rsvped ? (
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#eef4e9] px-3 py-2 text-[12px] font-semibold text-[#38683f]">
                <Ticket size={14} /> Convidado confirmado
              </span>
            ) : (
              <Button size="sm" onClick={() => onRsvp(event)}>
                {event.rsvpFast ? "RSVP rápido" : "Confirmar presença"}
              </Button>
            )}
            <Button size="sm" variant="ghost" onClick={() => setExpanded((value) => !value)}>
              {expanded ? "Ocultar detalhes" : "Ver detalhes"}
              <ChevronDown size={14} className={cn("transition", expanded && "rotate-180")} />
            </Button>
            <span className="ml-auto text-[11px] text-muted">
              {formatNumber(event.attendees)} pessoas
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}

export function Events() {
  const { events: allEvents, savedEvents, rsvpedEvents } = useAppState();
  const { toggleSavedEvent, rsvpToEvent } = useAppActions();
  const [tab, setTab] = useState("recomendados");
  const [term, setTerm] = useState("");
  const [place, setPlace] = useState("");
  const [filters, setFilters] = useState({});
  const [easyOnly, setEasyOnly] = useState(false);
  const toast = useToast();

  const toggleFilter = (group, value) => {
    setFilters((current) => {
      const groupValues = current[group] ?? [];
      return {
        ...current,
        [group]: groupValues.includes(value)
          ? groupValues.filter((item) => item !== value)
          : [...groupValues, value],
      };
    });
  };

  const clearFilters = () => {
    setFilters({});
    setEasyOnly(false);
    setTerm("");
    setPlace("");
  };

  const hasFilters = Boolean(
    term || place || easyOnly || Object.values(filters).some((list) => list?.length),
  );

  const results = useMemo(() => {
    return allEvents.filter((event) => {
      if (tab === "salvos" && !savedEvents.includes(event.id)) return false;
      const matchesTerm =
        !term.trim() ||
        `${event.title} ${event.artist} ${event.tags.join(" ")}`
          .toLowerCase()
          .includes(term.trim().toLowerCase());
      const matchesPlace =
        !place.trim() || event.location.toLowerCase().includes(place.trim().toLowerCase());
      const matchesGroups = Object.entries(filters).every(([group, values]) => {
        if (!values?.length) return true;
        if (group === "model") return values.includes(event.model);
        if (group === "type") return values.includes(event.type);
        if (group === "level") return values.includes(event.level);
        return true;
      });
      return matchesTerm && matchesPlace && matchesGroups && (!easyOnly || event.rsvpFast);
    });
  }, [allEvents, tab, term, place, filters, savedEvents, easyOnly]);

  const saveEvent = (event) => {
    const willSave = !savedEvents.includes(event.id);
    toggleSavedEvent(event.id);
    toast(
      willSave ? "Evento salvo — veja em Itens salvos" : "Evento removido dos itens salvos",
    );
  };

  const rsvp = (event) => {
    rsvpToEvent(event.id);
    toast(`Presença confirmada para ${event.title}`);
  };

  return (
    <div className="mx-auto max-w-[1120px] space-y-4">
      <header className="card overflow-hidden">
        <div className="relative bg-ink px-5 py-5 text-cream sm:px-6">
          <div className="absolute -top-16 right-10 size-44 rounded-full bg-brand-600/40 blur-3xl" />
          <div className="relative flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="flex items-center gap-1.5 text-[10px] font-bold tracking-[0.16em] text-brand-200 uppercase">
                <Sparkles size={12} /> Próximos shows para você
              </p>
              <h1 className="mt-1.5 font-display text-[1.8rem] leading-tight font-semibold tracking-tight">
                Eventos para você
              </h1>
              <p className="mt-1 text-xs text-cream/60">
                {allEvents.length} shows compatíveis com o seu gosto musical
              </p>
            </div>
            <Button
              variant="soft"
              size="sm"
              onClick={() => toast("Alerta de eventos ativado para o seu perfil")}
            >
              <Bell size={14} /> Criar alerta de shows
            </Button>
          </div>

          <div className="relative mt-4 flex flex-col gap-2 sm:flex-row">
            <div className="relative flex-1">
              <Search
                size={16}
                className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted"
              />
              <input
                value={term}
                onChange={(event) => setTerm(event.target.value)}
                placeholder="Show, artista ou estilo musical"
                aria-label="Show, artista ou estilo musical"
                className="field h-10 border-transparent pl-9"
              />
            </div>
            <div className="relative sm:w-56">
              <MapPin
                size={16}
                className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted"
              />
              <input
                value={place}
                onChange={(event) => setPlace(event.target.value)}
                placeholder="Cidade ou online"
                aria-label="Cidade ou online"
                className="field h-10 border-transparent pl-9"
              />
            </div>
            <Button
              size="md"
              onClick={() => toast(`${results.length} eventos encontrados`)}
              className="sm:w-32"
            >
              Buscar
            </Button>
          </div>
        </div>
      </header>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <Segmented
          options={[
            { value: "recomendados", label: "Recomendados" },
            { value: "salvos", label: "Salvos", count: savedEvents.length },
          ]}
          value={tab}
          onChange={setTab}
        />
        <div className="flex items-center gap-2 text-[11px] text-muted">
          <SlidersHorizontal size={13} />
          {results.length} resultados · ordenar por
          <select
            className="cursor-pointer rounded-lg border border-line bg-white px-2 py-1 text-[11px] font-semibold text-ink-soft focus:border-brand-400 focus:outline-none"
            aria-label="Ordenar eventos"
            defaultValue="recentes"
          >
            <option value="recentes">Mais recentes</option>
            <option value="relevantes">Mais relevantes</option>
            <option value="preco">Menor preço</option>
          </select>
        </div>
      </div>

      <div className="grid items-start gap-4 lg:grid-cols-[236px_minmax(0,1fr)]">
        <aside className="card sticky top-20 hidden p-4 lg:block">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-base font-semibold tracking-tight">Filtros</h2>
            {hasFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="cursor-pointer text-[11px] font-semibold text-brand-700 hover:underline"
              >
                Limpar
              </button>
            )}
          </div>

          <div className="mt-3 space-y-4">
            {FILTER_GROUPS.map((group) => (
              <fieldset key={group.id}>
                <legend className="mb-1.5 text-[10px] font-bold tracking-[0.12em] text-muted uppercase">
                  {group.title}
                </legend>
                <div className="space-y-1">
                  {group.options.map((option) => {
                    const checked = filters[group.id]?.includes(option);
                    return (
                      <label
                        key={option}
                        className="flex cursor-pointer items-center gap-2 rounded-lg px-1.5 py-1 text-[12.5px] text-ink-soft transition hover:bg-brand-50/60"
                      >
                        <input
                          type="checkbox"
                          checked={Boolean(checked)}
                          onChange={() => toggleFilter(group.id, option)}
                          className="size-3.5 rounded border-line-strong accent-brand-600"
                        />
                        {option}
                      </label>
                    );
                  })}
                </div>
              </fieldset>
            ))}

            <div className="border-t border-line/70 pt-3">
              <p className="text-[10px] font-bold tracking-[0.12em] text-muted uppercase">
                Presença
              </p>
              <label className="mt-1.5 flex cursor-pointer items-center gap-2 rounded-lg px-1.5 py-1 text-[12.5px] text-ink-soft transition hover:bg-brand-50/60">
                <input
                  type="checkbox"
                  checked={easyOnly}
                  onChange={(event) => setEasyOnly(event.target.checked)}
                  className="size-3.5 rounded border-line-strong accent-brand-600"
                />
                RSVP rápido
              </label>
            </div>
          </div>

          <div className="mt-4 rounded-xl bg-brand-50/70 p-3">
            <p className="text-[11px] font-semibold text-brand-800">Perfil em dia?</p>
            <p className="mt-1 text-[11px] leading-relaxed text-brand-900/70">
              Mantenha músicas, shows e aulas atualizados para aparecer nos eventos certos.
            </p>
          </div>
        </aside>

        <div className="min-w-0 space-y-3">
          <div className="flex gap-2 overflow-x-auto lg:hidden">
            {["Presencial", "Show", "DJ Set", "18 anos"].map((option) => {
              const group = option === "18 anos" ? "level" : option === "Presencial" ? "model" : "type";
              const checked = filters[group]?.includes(option);
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => toggleFilter(group, option)}
                  className={cn(
                    "shrink-0 cursor-pointer rounded-full border px-3 py-1.5 text-[11px] font-semibold transition",
                    checked
                      ? "border-brand-600 bg-brand-600 text-cream"
                      : "border-line bg-white text-muted",
                  )}
                >
                  {option}
                </button>
              );
            })}
          </div>

          {results.length === 0 ? (
            <div className="card flex flex-col items-center px-6 py-14 text-center">
              <span className="grid size-12 place-items-center rounded-full bg-brand-50 text-brand-700">
                <Calendar size={22} />
              </span>
              <p className="mt-3 font-display text-lg font-semibold text-ink">
                Nenhum evento com esses filtros
              </p>
              <p className="mt-1 max-w-sm text-sm text-muted">
                Tente remover algum filtro ou buscar por outro artista.
              </p>
              <Button variant="secondary" size="sm" onClick={clearFilters} className="mt-4">
                Limpar filtros
              </Button>
            </div>
          ) : (
            results.map((event) => (
              <EventCard
                key={event.id}
                event={event}
                rsvped={rsvpedEvents.includes(event.id)}
                saved={savedEvents.includes(event.id)}
                onRsvp={rsvp}
                onSave={saveEvent}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}
