import { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowRight,
  BadgeCheck,
  Bookmark,
  Calendar,
  Compass,
  ExternalLink,
  Eye,
  GraduationCap,
  Headphones,
  Languages as LanguagesIcon,
  Link2,
  MapPin,
  MessageCircle,
  Mic,
  Music,
  Pencil,
  Play,
  Plus,
  Search,
  Share2,
  Sparkles,
  Ticket,
  ThumbsUp,
  TrendingUp,
  Users,
  Volume2,
  Wallet,
} from "lucide-react";
import { Artwork } from "../components/ui/Artwork";
import { Avatar } from "../components/ui/Avatar";
import { Button, IconButton } from "../components/ui/Button";
import { ConnectButton } from "../components/people/ConnectButton";
import { PersonRow } from "../components/people/PersonRow";
import { SiteFooter } from "../components/layout/SiteFooter";
import { useToast } from "../components/ui/toast-context";
import { useAppState } from "../store/app-context";
import { cn, formatNumber } from "../lib/utils";

const TONES = {
  brown: "bg-brand-600 text-cream",
  amber: "bg-brand-500 text-cream",
  sand: "bg-brand-200 text-brand-900",
};

function Section({ id, title, subtitle, action, children, className }) {
  return (
    <section id={id} className={cn("card scroll-mt-36 p-5 sm:p-6", className)}>
      <header className="mb-4 flex items-start justify-between gap-4">
        <div>
          <h2 className="font-display text-xl leading-tight font-semibold tracking-tight text-ink">
            {title}
          </h2>
          {subtitle && <p className="mt-0.5 text-xs text-muted">{subtitle}</p>}
        </div>
        {action}
      </header>
      {children}
    </section>
  );
}

function LinkCard({ icon: Icon, label, href, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center gap-2 rounded-xl border border-line/80 bg-cream/40 px-3 py-2.5 text-left transition hover:border-brand-300 hover:bg-brand-50/60"
    >
      <Icon size={15} className="text-brand-600" />
      <span className="min-w-0 text-[13px] font-medium text-ink">{label}</span>
      {href ? (
        <ExternalLink size={12} className="ml-auto opacity-60 group-hover:opacity-100" />
      ) : null}
    </button>
  );
}

function MusicCard({ musica }) {
  return (
    <article
      className="group flex items-center gap-3 rounded-xl border border-line/80 bg-cream/40 p-3 transition hover:border-brand-300"
    >
      <Artwork variant={musica.seed} className="size-16 rounded-lg" />
      <div className="min-w-0 flex-1">
        <p className="text-[10px] font-bold tracking-[0.12em] text-brand-700 uppercase">
          {musica.type}
        </p>
        <p className="mt-0.5 text-[13px] leading-tight font-semibold text-ink group-hover:text-brand-700">
          {musica.title}
        </p>
        <p className="mt-0.5 text-[11px] text-muted">
          {musica.album} · {musica.year}
        </p>
      </div>
      <div className="flex items-center gap-2 text-[11px] text-muted">
        <Headphones size={13} /> {musica.plays} plays
      </div>
      <Button size="sm" variant="ghost" className="ml-2" onClick={() => {}}>
        <Play size={14} />
      </Button>
    </article>
  );
}

function EventItem({ evento }) {
  return (
    <li
      key={evento.id}
      className={cn(
        "flex gap-3.5",
        "border-b border-line/70 pb-4 last:border-b-0 last:pb-0",
      )}
    >
      <span
        className={cn(
          "grid size-10 shrink-0 place-items-center rounded-lg font-display text-[12px] font-semibold tracking-tight",
          TONES[evento.tone] ?? TONES.brown,
        )}
      >
        {evento.logo}
      </span>
      <div className="min-w-0 flex-1">
        <h3 className="text-[14px] leading-tight font-semibold text-ink">
          {evento.title}
        </h3>
        <p className="mt-0.5 text-[13px] text-ink-soft">
          {evento.artist} · {evento.type}
        </p>
        <p className="mt-0.5 text-[11.5px] text-muted">
          <MapPin size={12} /> {evento.location} · {evento.date} · {evento.time}
        </p>
        <p className="mt-0.5 text-[11.5px] text-muted">
          <Wallet size={12} /> {evento.price}
        </p>
      </div>
      <Button size="sm" variant="outline" onClick={() => {}}>
        <Ticket size={13} /> Ingressos
      </Button>
    </li>
  );
}

function AulaItem({ aula }) {
  return (
    <li
      key={aula.id}
      className={cn(
        "flex gap-3.5",
        "border-b border-line/70 pb-4 last:border-b-0 last:pb-0",
      )}
    >
      <div className="grid size-10 shrink-0 place-items-center rounded-lg bg-cream-deep font-display text-[12px] font-semibold text-brand-800">
        <Music size={13} />
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="text-[14px] leading-tight font-semibold text-ink">
          {aula.tipo}
        </h3>
        <p className="mt-0.5 text-[13px] text-ink-soft">{aula.formato}</p>
        <p className="mt-0.5 text-[11.5px] text-muted">
          <Wallet size={12} /> {aula.valor}
        </p>
        <p className="mt-1 text-[11.5px] leading-relaxed text-ink-soft">
          {aula.descricao}
        </p>
      </div>
      <Button size="sm" onClick={() => {}}>
        <Calendar size={13} /> Agendar
      </Button>
    </li>
  );
}

export function Profile({ other = false }) {
  const { id } = useParams();
  const { user, people } = useAppState();
  const person = other ? people.find((item) => item.id === id) ?? people[0] : user;
  const isOwn = !other;
  const toast = useToast();
  const navigate = useNavigate();
  const [allSkills, setAllSkills] = useState(false);
  const [saved, setSaved] = useState(false);

  const suggested = useMemo(
    () => people.filter((item) => item.id !== person.id).slice(0, 3),
    [people, person.id],
  );

  const skills = allSkills ? person.skills : person.skills.slice(0, 5);

  const sections = [
    { id: "sobre", label: "Sobre" },
    { id: "musicas", label: "Músicas" },
    { id: "eventos", label: "Shows" },
    { id: "aulas", label: "Aulas" },
    { id: "formacao", label: "Formação" },
    { id: "competencias", label: "Competências" },
  ];

  return (
    <div className="mx-auto max-w-[1120px] space-y-3.5">
      <header className="card overflow-hidden">
        <div className="relative">
          <Artwork variant={person.cover ?? "cover"} className="h-40 sm:h-56" />
          <div className="absolute top-4 right-4 flex items-center gap-2">
            <span className="hidden rounded-full bg-ink/45 px-3 py-1.5 text-[10px] font-bold tracking-[0.14em] text-cream uppercase backdrop-blur sm:block">
              Perfil {isOwn ? "do músico" : "público"}
            </span>
          </div>
        </div>

        <div className="px-5 pb-5 sm:px-8">
          <div className="-mt-14 flex flex-wrap items-end justify-between gap-4 sm:-mt-16">
            <Avatar
              name={person.name}
              seed={person.avatarSeed}
              size={128}
              className="rounded-full ring-4 ring-white"
            />

            <div className="flex flex-wrap items-center gap-2 pb-1">
              {isOwn ? (
                <>
                  <Button size="sm" onClick={() => navigate("/configuracoes")}>
                    <Pencil size={14} /> Editar perfil
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => toast("Link do perfil copiado")}
                  >
                    <Share2 size={14} /> Compartilhar
                  </Button>
                </>
              ) : (
                <>
                  <ConnectButton person={person} size="sm" />
                  <Button as={Link} to="/mensagens" variant="secondary" size="sm">
                    Mensagem
                  </Button>
                </>
              )}
              <IconButton
                label="Mais opções"
                className="border border-line-strong bg-white"
                onClick={() => toast("Mais opções em breve")}
              >
                <span className="text-base leading-none">···</span>
              </IconButton>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-start justify-between gap-6">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-display text-[1.9rem] leading-tight font-semibold tracking-tight text-ink sm:text-[2.2rem]">
                  {person.name}
                </h1>
                <BadgeCheck size={22} className="text-brand-600" />
              </div>
              <p className="mt-1 max-w-xl text-[15px] leading-snug font-medium text-ink-soft">
                {person.headline}
              </p>

              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
                <span className="inline-flex items-center gap-1">
                  <MapPin size={13} /> {person.cidade || person.location}
                </span>
                <Link
                  to="/perfil"
                  className="inline-flex items-center gap-1 font-semibold text-brand-700 hover:underline"
                >
                  <Link2 size={13} /> {person.website}
                </Link>
                <span className="inline-flex items-center gap-1">
                  <Users size={13} />{" "}
                  <strong className="font-semibold text-ink-soft">
                    {formatNumber(person.connections)}
                  </strong>{" "}
                  conexões
                </span>
                <span className="inline-flex items-center gap-1">
                  <Volume2 size={13} />{" "}
                  <strong className="font-semibold text-ink-soft">
                    {formatNumber(person.monthlyListeners ?? person.followers)}
                  </strong>{" "}
                  ouvintes/mês
                </span>
              </div>

              {person.openToWork && (
                <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#eef4e9] px-3 py-1.5 text-[11px] font-bold text-[#38683f]">
                  <Mic size={13} className="text-[#3f8f5a]" />
                  Disponível para shows e aulas
                </span>
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              {isOwn
                ? people.slice(0, 4).map((item) => (
                    <Link key={item.id} to={`/perfil/${item.id}`} title={item.name}>
                      <Avatar name={item.name} seed={item.avatarSeed} size={44} ring />
                    </Link>
                  ))
                : null}
            </div>
          </div>

          {/* Links rápidos: músicas, shows, aulas */}
          <div className="mt-5 grid gap-2 sm:grid-cols-3">
            {person.linkMusica && (
              <LinkCard
                icon={Music}
                label="Ouvir músicas"
                href={person.linkMusica}
                onClick={() => toast("Abrindo link de músicas em uma nova aba")}
              />
            )}
            {person.linkEvento && (
              <LinkCard
                icon={Calendar}
                label="Ver próximos shows"
                href={person.linkEvento}
                onClick={() => toast("Abrindo agenda de shows em uma nova aba")}
              />
            )}
            {person.linkAula && (
              <LinkCard
                icon={Headphones}
                label="Agendar aula"
                href={person.linkAula}
                onClick={() => toast("Abrindo contato para aulas em uma nova aba")}
              />
            )}
          </div>
        </div>
      </header>

      <nav className="card no-scrollbar sticky top-16 z-30 flex gap-1 overflow-x-auto p-1.5">
        {sections.map((section) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            className="shrink-0 rounded-full px-3.5 py-1.5 text-[11.5px] font-semibold text-muted transition hover:bg-brand-50 hover:text-brand-700"
          >
            {section.label}
          </a>
        ))}
      </nav>

      <div className="grid items-start gap-3.5 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="min-w-0 space-y-3.5">
          <Section id="sobre" title="Sobre">
            <p className="text-[13.5px] leading-relaxed whitespace-pre-line text-ink-soft">
              {person.bio || person.about}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {(person.genero ?? []).map((genero) => (
                <span
                  key={genero}
                  className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-[11px] font-semibold text-brand-800"
                >
                  <Music size={12} /> {genero}
                </span>
              ))}
              {person.instrumento && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-[11px] font-semibold text-brand-800">
                  <Mic size={12} /> {person.instrumento}
                </span>
              )}
            </div>
          </Section>

          {person.musicas?.length > 0 && (
            <Section id="musicas" title="Músicas" subtitle="Suas faixas e lançamentos disponíveis">
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {person.musicas.map((musica) => (
                  <MusicCard key={musica.id} musica={musica} />
                ))}
              </div>
              {isOwn && (
                <div className="mt-4 flex justify-end">
                  <Button variant="secondary" size="sm" onClick={() => toast("Adicionar música em breve")}>
                    <Plus size={14} /> Adicionar faixa
                  </Button>
                </div>
              )}
            </Section>
          )}

          {person.eventos?.length > 0 && (
            <Section id="eventos" title="Shows e Eventos" subtitle="Próximas apresentações ao vivo">
              <ol className="space-y-0">
                {person.eventos.map((evento) => (
                  <EventItem key={evento.id} evento={evento} />
                ))}
              </ol>
              {isOwn && (
                <div className="mt-4 flex justify-end">
                  <Button variant="secondary" size="sm" onClick={() => toast("Criar evento em breve")}>
                    <Plus size={14} /> Criar show
                  </Button>
                </div>
              )}
            </Section>
          )}

          {person.aulas?.length > 0 && (
            <Section id="aulas" title="Aulas de Música" subtitle="Aulas que você ministra">
              <ol className="space-y-0">
                {person.aulas.map((aula) => (
                  <AulaItem key={aula.id} aula={aula} />
                ))}
              </ol>
              {isOwn && (
                <div className="mt-4 flex justify-end">
                  <Button variant="secondary" size="sm" onClick={() => toast("Criar aula em breve")}>
                    <Plus size={14} /> Criar aula
                  </Button>
                </div>
              )}
            </Section>
          )}

          <Section id="formacao" title="Formação acadêmica">
            <ol className="space-y-4">
              {person.education.map((item, index) => (
                <li
                  key={item.course}
                  className={cn(
                    "flex gap-3.5",
                    index !== person.education.length - 1 && "border-b border-line/70 pb-4",
                  )}
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-cream-deep font-display text-[12px] font-semibold text-brand-800">
                    {item.logo}
                  </span>
                  <div>
                    <h3 className="text-[14.5px] leading-tight font-semibold text-ink">
                      {item.course}
                    </h3>
                    <p className="mt-0.5 text-[13px] text-ink-soft">{item.school}</p>
                    <p className="mt-0.5 text-[11.5px] text-muted">{item.period}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Section>

          <Section
            id="competencias"
            title="Competências"
            action={
              <IconButton label="Adicionar competência" onClick={() => toast("Em breve")}>
                <Plus size={16} />
              </IconButton>
            }
          >
            <ul className="grid gap-2 sm:grid-cols-2">
              {skills.map((skill) => (
                <li
                  key={skill.name}
                  className="flex items-center justify-between gap-3 rounded-xl border border-line/80 bg-cream/40 px-3 py-2.5"
                >
                  <span className="text-[13px] font-medium text-ink">{skill.name}</span>
                  <span className="flex items-center gap-1 text-[11px] font-semibold text-brand-700">
                    <ThumbsUp size={11} /> {skill.endorsements}
                  </span>
                </li>
              ))}
            </ul>
            {person.skills.length > 5 && (
              <button
                type="button"
                onClick={() => setAllSkills((value) => !value)}
                className="mt-3 flex cursor-pointer items-center gap-1 text-xs font-semibold text-brand-700 hover:underline"
              >
                {allSkills ? "Mostrar menos" : `Mostrar todas as ${person.skills.length} competências`}
                <ArrowRight size={13} className={cn("transition", allSkills && "-rotate-90")} />
              </button>
            )}
          </Section>
        </div>

        <aside className="space-y-3.5 lg:sticky lg:top-36">
          {isOwn && (
            <section className="card p-5">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-base font-semibold tracking-tight">Análise do perfil</h2>
                <span className="rounded-full bg-brand-50 px-2 py-0.5 text-[10px] font-bold text-brand-700">
                  82%
                </span>
              </div>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-cream-deep">
                <div className="h-full w-[82%] rounded-full bg-gradient-to-r from-brand-500 to-brand-300" />
              </div>
              <p className="mt-2 text-[11px] text-muted">
                Perfil forte. Adicione mais uma música e um show para chegar a 90%.
              </p>

              <dl className="mt-4 space-y-2.5 border-t border-line/70 pt-3">
                {[
                  ["Ouvintes mensais", person.monthlyListeners ?? person.followers, Music],
                  ["Visitas ao perfil", person.profileViews, Eye],
                  ["Impressões das publicações", person.stats?.postImpressions ?? 18420, TrendingUp],
                ].map(([label, value, Icon]) => (
                  <div key={label} className="flex items-center justify-between gap-2 text-[11.5px]">
                    <dt className="flex items-center gap-1.5 text-muted">
                      <Icon size={13} /> {label}
                    </dt>
                    <dd className="font-bold text-brand-700">{formatNumber(value)}</dd>
                  </div>
                ))}
              </dl>

              <Button
                variant="secondary"
                size="sm"
                full
                className="mt-4"
                onClick={() => toast("Relatório completo disponível com o back-end")}
              >
                Ver todas as análises
              </Button>
            </section>
          )}

          {!isOwn && (
            <section className="card p-5">
              <h2 className="font-display text-base font-semibold tracking-tight">
                Conexões em comum
              </h2>
              <p className="mt-1 text-[11.5px] text-muted">
                {person.mutual} pessoas que vocês conhecem.
              </p>
              <div className="mt-3 flex -space-x-2">
                {suggested.map((item) => (
                  <Avatar
                    key={item.id}
                    name={item.name}
                    seed={item.avatarSeed}
                    size={34}
                    ring
                  />
                ))}
                <span className="grid size-[34px] place-items-center rounded-full bg-brand-50 text-[10px] font-bold text-brand-700 ring-2 ring-white">
                  +{Math.max(0, person.mutual - 3)}
                </span>
              </div>
            </section>
          )}

          <section className="card overflow-hidden">
            <header className="flex items-center justify-between px-4 pt-4 pb-2">
              <h2 className="font-display text-[15px] font-semibold tracking-tight">
                Músicos parecidos
              </h2>
              <IconButton label="Salvar" onClick={() => setSaved((value) => !value)}>
                <Bookmark size={15} className={saved ? "fill-brand-600 text-brand-600" : ""} />
              </IconButton>
            </header>
            <div className="divide-y divide-line/70 border-t border-line/70">
              {suggested.map((item) => (
                <div key={item.id} className="px-4 py-3.5">
                  <PersonRow person={item} />
                </div>
              ))}
            </div>
            <Link
              to="/rede"
              className="block border-t border-line/70 py-2.5 text-center text-xs font-semibold text-brand-700 hover:bg-brand-50/60"
            >
              Ver mais músicos
            </Link>
          </section>

          <div className="rounded-2xl border border-brand-200/70 bg-brand-50/60 p-4">
            <p className="flex items-center gap-1.5 text-[10px] font-bold tracking-[0.14em] text-brand-700 uppercase">
              <Sparkles size={12} /> Dica
            </p>
            <p className="mt-1.5 text-[12px] leading-relaxed text-brand-900/80">
              Perfis com músicas, shows e aulas divulgadas recebem até 3× mais contatos e
              contratações.
            </p>
          </div>

          <SiteFooter />
        </aside>
      </div>
    </div>
  );
}
