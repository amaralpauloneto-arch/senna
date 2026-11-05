import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Check, Search, Users, X } from "lucide-react";
import { Avatar } from "../components/ui/Avatar";
import { Button } from "../components/ui/Button";
import { Segmented } from "../components/ui/Segmented";
import { PersonCard } from "../components/people/PersonCard";
import { SiteFooter } from "../components/layout/SiteFooter";
import { useToast } from "../components/ui/toast-context";
import { useAppActions, useAppState } from "../store/app-context";
import { cn, pluralize } from "../lib/utils";

const FILTERS = ["Todos", "Design", "Produto", "Engenharia", "Dados", "Marketing"];

export function Network() {
  const { people, connections, invites } = useAppState();
  const { acceptInvite, declineInvite } = useAppActions();
  const [searchParams, setSearchParams] = useSearchParams();
  const [tab, setTab] = useState("sugestoes");
  const [filter, setFilter] = useState("Todos");
  const toast = useToast();

  // A busca do cabeçalho navega para /rede?q=... — a URL é a fonte da verdade
  // do campo, então o termo digitado permanece no endereço e pode ser compartilhado.
  const query = searchParams.get("q") ?? "";

  const changeQuery = (value) => {
    setSearchParams(value ? { q: value } : {}, { replace: true });
  };

  const connected = people.filter((person) => connections.includes(person.id));

  const results = useMemo(() => {
    const term = query.trim().toLowerCase();

    return people.filter((person) => {
      const matchesQuery =
        !term ||
        `${person.name} ${person.headline} ${person.location} ${person.area}`
          .toLowerCase()
          .includes(term);
      const matchesFilter = filter === "Todos" || person.area === filter;
      return matchesQuery && matchesFilter;
    });
  }, [people, query, filter]);

  const tabs = [
    { value: "sugestoes", label: "Sugestões", count: people.length },
    { value: "convites", label: "Convites", count: invites.length },
    { value: "conexoes", label: "Conexões", count: connected.length },
  ];

  const respondInvite = (invite, accepted) => {
    if (accepted) {
      acceptInvite(invite.id);
      toast(`Você e ${invite.name.split(" ")[0]} agora estão conectados`);
    } else {
      declineInvite(invite.id);
      toast("Convite recusado");
    }
  };

  const visiblePeople =
    tab === "conexoes" ? results.filter((person) => connections.includes(person.id)) : results;

  return (
    <div className="mx-auto max-w-[1120px] space-y-4">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-[1.8rem] leading-tight font-semibold tracking-tight text-ink">
            Minha rede
          </h1>
          <p className="mt-1 text-sm text-muted">
            {pluralize(connected.length, "conexão ativa", "conexões ativas")} ·{" "}
            {pluralize(invites.length, "convite pendente", "convites pendentes")}
          </p>
        </div>

        <div className="flex w-full items-center gap-2 sm:w-auto">
          <div className="relative flex-1 sm:w-72">
            <Search
              size={16}
              className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted"
            />
            <input
              value={query}
              onChange={(event) => changeQuery(event.target.value)}
              placeholder="Buscar por nome, cargo ou cidade"
              className="field h-10 pl-9"
              aria-label="Buscar pessoas"
            />
          </div>
          <Button variant="secondary" size="md" onClick={() => toast("Convites atualizados")}>
            <Users size={15} />
          </Button>
        </div>
      </header>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <Segmented options={tabs} value={tab} onChange={setTab} />
        {tab === "sugestoes" && (
          <div className="no-scrollbar flex gap-1.5 overflow-x-auto">
            {FILTERS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                className={cn(
                  "shrink-0 cursor-pointer rounded-full border px-3 py-1.5 text-[11px] font-semibold transition",
                  filter === item
                    ? "border-brand-600 bg-brand-600 text-cream"
                    : "border-line bg-white text-muted hover:border-brand-300 hover:text-brand-700",
                )}
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </div>

      {tab === "convites" && (
        <section className="space-y-3">
          {invites.length === 0 ? (
            <EmptyState
              title="Nenhum convite pendente"
              description="Quando alguém quiser se conectar, o convite aparece aqui."
            />
          ) : (
            <div className="grid gap-3 md:grid-cols-2">
              {invites.map((invite) => (
                <article key={invite.id} className="card flex items-start gap-4 p-4">
                  <Avatar name={invite.name} seed={invite.avatarSeed} size={56} />
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-lg leading-tight font-semibold tracking-tight text-ink">
                      {invite.name}
                    </p>
                    <p className="mt-1 text-[12.5px] leading-snug text-muted">{invite.headline}</p>
                    <p className="mt-1.5 text-[11px] font-medium text-brand-700">
                      {pluralize(invite.mutual, "conexão em comum", "conexões em comum")} ·{" "}
                      {invite.time}
                    </p>
                    <div className="mt-3 flex gap-2">
                      <Button size="sm" onClick={() => respondInvite(invite, true)}>
                        <Check size={14} /> Aceitar
                      </Button>
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => respondInvite(invite, false)}
                      >
                        <X size={14} /> Recusar
                      </Button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
          <p className="px-1 text-[11px] text-muted">
            Dica: convites com mensagem personalizada têm mais chance de serem aceitos.
          </p>
        </section>
      )}

      {tab !== "convites" && (
        <section>
          {visiblePeople.length === 0 ? (
            <EmptyState
              title="Nenhuma pessoa encontrada"
              description="Tente outro nome, cargo ou ajuste os filtros de área."
            />
          ) : (
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {visiblePeople.map((person) => (
                <PersonCard key={person.id} person={person} />
              ))}
            </div>
          )}
        </section>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-brand-200/70 bg-brand-50/60 px-5 py-4">
        <div>
          <p className="font-display text-base font-semibold text-brand-900">
            Amplie sua rede com curadoria
          </p>
          <p className="mt-0.5 text-xs text-brand-900/70">
            Receba sugestões semanais de pessoas da sua área e empresas que estão contratando.
          </p>
        </div>
        <Button size="sm" onClick={() => toast("Preferências de sugestão salvas")}>
          Ativar sugestões semanais
        </Button>
      </div>

      <SiteFooter />
    </div>
  );
}

function EmptyState({ title, description }) {
  return (
    <div className="card flex flex-col items-center px-6 py-14 text-center">
      <span className="grid size-12 place-items-center rounded-full bg-brand-50 text-brand-700">
        <Users size={22} />
      </span>
      <p className="mt-3 font-display text-lg font-semibold text-ink">{title}</p>
      <p className="mt-1 max-w-sm text-sm text-muted">{description}</p>
      <Button as={Link} to="/" variant="secondary" size="sm" className="mt-4">
        Voltar ao início
      </Button>
    </div>
  );
}
