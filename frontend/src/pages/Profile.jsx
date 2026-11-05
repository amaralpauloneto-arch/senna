import { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowRight,
  BadgeCheck,
  Bookmark,
  Compass,
  Eye,
  GraduationCap,
  Languages as LanguagesIcon,
  Link2,
  MapPin,
  Pencil,
  Plus,
  Search,
  Share2,
  Sparkles,
  ThumbsUp,
  TrendingUp,
  Users,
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

function deriveProfile(person) {
  const [rolePart, companyPart] = person.headline.split(" na ");
  const company = companyPart ?? person.headline.split("·")[1]?.trim() ?? "Empresa";
  const role = rolePart.split("·")[0].trim();

  return {
    ...person,
    cover: "cover",
    about: `${person.name.split(" ")[0]} atua como ${person.headline.toLowerCase()}. Tem interesse em projetos de produto, colaboração entre times e trocas sobre carreira. Base em ${person.location}.`,
    website: "perfil.s.com",
    openToWork: false,
    connections: 300 + person.mutual * 7,
    followers: 800 + person.mutual * 11,
    experience: [
      {
        role,
        company,
        type: "Tempo integral",
        period: "2022 – o momento",
        duration: "4 anos",
        location: person.location,
        description:
          "Atuação em times multidisciplinares, com foco em qualidade de entrega e evolução contínua do produto.",
        logo: company
          .split(" ")
          .map((word) => word[0])
          .join("")
          .slice(0, 3)
          .toUpperCase(),
        tone: "brown",
      },
    ],
    education: [
      {
        course: "Formação superior na área",
        school: "Universidade Federal",
        period: "2013 – 2017",
        logo: "UF",
      },
    ],
    skills: [
      { name: "Colaboração", endorsements: 12 },
      { name: "Comunicação", endorsements: 9 },
      { name: "Produto digital", endorsements: 7 },
    ],
    languages: [{ name: "Português", level: "Nativo" }],
    highlights: [],
    stats: null,
  };
}

export function Profile({ other = false }) {
  const { id } = useParams();
  const { user, people } = useAppState();
  const person = other ? deriveProfile(people.find((item) => item.id === id) ?? people[0]) : user;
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
    { id: "experiencia", label: "Experiência" },
    { id: "formacao", label: "Formação" },
    { id: "competencias", label: "Competências" },
    { id: "idiomas", label: "Idiomas" },
  ];

  return (
    <div className="mx-auto max-w-[1120px] space-y-3.5">
      <header className="card overflow-hidden">
        <div className="relative">
          <Artwork variant={person.cover ?? "cover"} className="h-40 sm:h-56" />
          <div className="absolute top-4 right-4 flex items-center gap-2">
            <span className="hidden rounded-full bg-ink/45 px-3 py-1.5 text-[10px] font-bold tracking-[0.14em] text-cream uppercase backdrop-blur sm:block">
              Perfil {isOwn ? "profissional" : "público"}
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
                  <MapPin size={13} /> {person.location}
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
              </div>

              {person.openToWork && (
                <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#eef4e9] px-3 py-1.5 text-[11px] font-bold text-[#38683f]">
                  <span className="size-1.5 rounded-full bg-[#3f8f5a]" />
                  Disponível para novas oportunidades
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
        <a
          href="#destaques"
          className="ml-auto hidden shrink-0 items-center gap-1.5 rounded-full bg-brand-50 px-3.5 py-1.5 text-[11.5px] font-semibold text-brand-700 transition hover:bg-brand-100 sm:flex"
        >
          <Sparkles size={12} /> Destaques
        </a>
      </nav>

      <div className="grid items-start gap-3.5 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="min-w-0 space-y-3.5">
          <Section id="sobre" title="Sobre">
            <p className="text-[13.5px] leading-relaxed whitespace-pre-line text-ink-soft">
              {person.about}
            </p>
            {isOwn && (
              <div className="mt-4 flex flex-wrap gap-2 border-t border-line/70 pt-4">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-[11px] font-semibold text-brand-800">
                  <Compass size={12} /> Design de produto
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-[11px] font-semibold text-brand-800">
                  <Users size={12} /> Liderança de times
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-[11px] font-semibold text-brand-800">
                  <TrendingUp size={12} /> Estratégia
                </span>
              </div>
            )}
          </Section>

          {person.highlights?.length > 0 && (
            <Section
              id="destaques"
              title="Destaques"
              subtitle="Projetos, estudos de caso e apresentações"
            >
              <div className="grid gap-3 sm:grid-cols-3">
                {person.highlights.map((highlight) => (
                  <button
                    key={highlight.title}
                    type="button"
                    onClick={() => toast("Detalhe do destaque disponível em breve")}
                    className="group cursor-pointer overflow-hidden rounded-xl border border-line text-left transition hover:border-brand-300 hover:shadow-card"
                  >
                    <Artwork variant={highlight.seed} className="h-24">
                      <span className="absolute inset-0 bg-ink/10 transition group-hover:bg-ink/0" />
                    </Artwork>
                    <div className="p-3">
                      <p className="text-[10px] font-bold tracking-[0.12em] text-brand-700 uppercase">
                        {highlight.type}
                      </p>
                      <p className="mt-1 text-[13px] leading-tight font-semibold text-ink">
                        {highlight.title}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </Section>
          )}

          <Section id="experiencia" title="Experiência">
            <ol className="space-y-5">
              {person.experience.map((job, index) => (
                <li
                  key={`${job.company}-${job.role}`}
                  className={cn(
                    "flex gap-3.5",
                    index !== person.experience.length - 1 &&
                      "border-b border-line/70 pb-5",
                  )}
                >
                  <span
                    className={cn(
                      "grid size-11 shrink-0 place-items-center rounded-lg font-display text-[13px] font-semibold tracking-tight",
                      TONES[job.tone] ?? TONES.brown,
                    )}
                  >
                    {job.logo}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-[14.5px] leading-tight font-semibold text-ink">
                      {job.role}
                    </h3>
                    <p className="mt-0.5 text-[13px] text-ink-soft">
                      {job.company} · {job.type}
                    </p>
                    <p className="mt-0.5 text-[11.5px] text-muted">
                      {job.period} · {job.duration}
                    </p>
                    <p className="text-[11.5px] text-muted">{job.location}</p>
                    {job.description && (
                      <p className="mt-2 text-[13px] leading-relaxed text-ink-soft">
                        {job.description}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </Section>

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

          <Section id="idiomas" title="Idiomas">
            <ul className="divide-y divide-line/70">
              {person.languages.map((language) => (
                <li key={language.name} className="flex items-center gap-3 py-2.5 first:pt-0">
                  <LanguagesIcon size={16} className="text-brand-600" />
                  <span className="text-[13px] font-semibold text-ink">{language.name}</span>
                  <span className="text-[11.5px] text-muted">{language.level}</span>
                </li>
              ))}
            </ul>
          </Section>
        </div>

        <aside className="space-y-3.5 lg:sticky lg:top-36">
          {isOwn && (
            <section className="card p-5">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-base font-semibold tracking-tight">Análise do perfil</h2>
                <span className="rounded-full bg-brand-50 px-2 py-0.5 text-[10px] font-bold text-brand-700">
                  78%
                </span>
              </div>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-cream-deep">
                <div className="h-full w-[78%] rounded-full bg-gradient-to-r from-brand-500 to-brand-300" />
              </div>
              <p className="mt-2 text-[11px] text-muted">
                Perfil forte. Mais 3 competências e você chega a 90%.
              </p>

              <dl className="mt-4 space-y-2.5 border-t border-line/70 pt-3">
                {[
                  ["Visitas ao perfil", person.stats.profileViews, Eye],
                  ["Aparições na busca", person.stats.searchAppearances, Search],
                  ["Impressões das publicações", person.stats.postImpressions, TrendingUp],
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
                Pessoas parecidas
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
              Ver mais
            </Link>
          </section>

          <div className="rounded-2xl border border-brand-200/70 bg-brand-50/60 p-4">
            <p className="flex items-center gap-1.5 text-[10px] font-bold tracking-[0.14em] text-brand-700 uppercase">
              <GraduationCap size={12} /> Dica
            </p>
            <p className="mt-1.5 text-[12px] leading-relaxed text-brand-900/80">
              Perfis com foto, resumo e competências recebem até 3× mais visitas de recrutadores.
            </p>
          </div>

          <SiteFooter />
        </aside>
      </div>
    </div>
  );
}
