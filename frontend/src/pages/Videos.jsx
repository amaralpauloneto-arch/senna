import { useCallback, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  Bookmark,
  Clapperboard,
  Clock,
  Eye,
  Play,
  Search,
  Send,
  Sparkles,
} from "lucide-react";
import { Avatar } from "../components/ui/Avatar";
import { Button } from "../components/ui/Button";
import { Segmented } from "../components/ui/Segmented";
import { VideoCard } from "../components/videos/VideoCard";
import { VideoModal } from "../components/videos/VideoModal";
import { VideoPoster } from "../components/videos/VideoPoster";
import { VIDEO_CATEGORIES } from "../components/videos/video-meta";
import { useToast } from "../components/ui/toast-context";
import { useAppActions, useAppState } from "../store/app-context";
import { cn, formatNumber } from "../lib/utils";

export function Videos() {
  const { videos, savedVideos, likedVideos } = useAppState();
  const { toggleSavedVideo, toggleLikedVideo } = useAppActions();
  const [searchParams, setSearchParams] = useSearchParams();
  const [tab, setTab] = useState("todos");
  const [term, setTerm] = useState("");
  const toast = useToast();

  const counts = useMemo(
    () => ({
      aula: videos.filter((video) => video.category === "aula").length,
      musica: videos.filter((video) => video.category === "musica").length,
      evento: videos.filter((video) => video.category === "evento").length,
    }),
    [videos],
  );

  const results = useMemo(() => {
    const query = term.trim().toLowerCase();

    return videos.filter((video) => {
      if (tab === "salvos" && !savedVideos.includes(video.id)) return false;
      if (tab !== "todos" && tab !== "salvos" && video.category !== tab) return false;
      if (!query) return true;

      return `${video.title} ${video.author.name} ${video.tags.join(" ")} ${video.description}`
        .toLowerCase()
        .includes(query);
    });
  }, [videos, tab, term, savedVideos]);

  const featured = videos.find((video) => video.featured) ?? null;
  const showFeatured = tab === "todos" && !term.trim() && featured;

  const activeVideo =
    videos.find((video) => video.id === searchParams.get("video")) ?? null;

  const openVideo = useCallback(
    (video) => {
      const next = new URLSearchParams(searchParams);
      next.set("video", video.id);
      setSearchParams(next);
    },
    [searchParams, setSearchParams],
  );

  const closeVideo = useCallback(() => {
    const next = new URLSearchParams(searchParams);
    next.delete("video");
    setSearchParams(next, { replace: true });
  }, [searchParams, setSearchParams]);

  const toggleSave = (video) => {
    const willSave = !savedVideos.includes(video.id);
    toggleSavedVideo(video.id);
    toast(
      willSave
        ? "Vídeo salvo — veja em Itens salvos"
        : "Vídeo removido dos itens salvos",
    );
  };

  const toggleLike = (video) => {
    const willLike = !likedVideos.includes(video.id);
    toggleLikedVideo(video.id);
    toast(willLike ? "Vídeo curtido" : "Curtida removida");
  };

  const heading = term.trim()
    ? "Resultados da busca"
    : tab === "salvos"
      ? "Vídeos salvos"
      : tab === "todos"
        ? "Todos os vídeos"
        : VIDEO_CATEGORIES[tab].plural;

  const subheading = term.trim()
    ? `Para “${term.trim()}”`
    : tab === "todos"
      ? "Prévias de aulas, músicas e eventos em um só lugar."
      : tab === "salvos"
        ? "Sua lista para assistir depois."
        : VIDEO_CATEGORIES[tab].description;

  return (
    <div className="mx-auto max-w-[1120px] space-y-4">
      <header className="card overflow-hidden">
        <div className="relative bg-ink px-5 py-5 text-cream sm:px-6">
          <div className="absolute -top-16 right-10 size-44 rounded-full bg-brand-600/40 blur-3xl" />
          <div className="relative flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="flex items-center gap-1.5 text-[10px] font-bold tracking-[0.16em] text-brand-200 uppercase">
                <Sparkles size={12} /> Vídeos da sua rede
              </p>
              <h1 className="mt-1.5 font-display text-[1.8rem] leading-tight font-semibold tracking-tight">
                Vídeos
              </h1>
              <p className="mt-1 max-w-xl text-xs leading-relaxed text-cream/60">
                Prévias de aulas, videoclipes e registros de shows de músicos que
                você acompanha.
              </p>
            </div>
            <Button
              variant="soft"
              size="sm"
              onClick={() => toast("Upload de vídeo disponível com o back-end")}
            >
              <Send size={14} /> Enviar vídeo
            </Button>
          </div>

          <form
            onSubmit={(event) => {
              event.preventDefault();
              toast(`${results.length} vídeos encontrados`);
            }}
            className="relative mt-4 flex flex-col gap-2 sm:flex-row"
          >
            <div className="relative flex-1">
              <Search
                size={16}
                className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted"
              />
              <input
                value={term}
                onChange={(event) => setTerm(event.target.value)}
                placeholder="Buscar por aula, música, evento ou músico"
                aria-label="Buscar vídeos"
                className="field h-10 border-transparent pl-9"
              />
            </div>
            <Button type="submit" size="md" className="sm:w-32">
              Buscar
            </Button>
          </form>

          <div className="relative mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-cream/50">
            <span>{videos.length} vídeos</span>
            <span>·</span>
            <span>{counts.aula} aulas</span>
            <span>·</span>
            <span>{counts.musica} músicas</span>
            <span>·</span>
            <span>{counts.evento} eventos</span>
          </div>
        </div>
      </header>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="no-scrollbar max-w-full overflow-x-auto">
          <Segmented
            options={[
              { value: "todos", label: "Todos", count: videos.length },
              { value: "aula", label: "Aulas", count: counts.aula },
              { value: "musica", label: "Músicas", count: counts.musica },
              { value: "evento", label: "Eventos", count: counts.evento },
              { value: "salvos", label: "Salvos", count: savedVideos.length },
            ]}
            value={tab}
            onChange={setTab}
          />
        </div>
        <span className="text-[11px] text-muted">
          {results.length} {results.length === 1 ? "vídeo" : "vídeos"}
        </span>
      </div>

      {showFeatured ? (
        <article className="card overflow-hidden">
          <div className="grid lg:grid-cols-[1.45fr_1fr]">
            <button
              type="button"
              onClick={() => openVideo(featured)}
              aria-label={`Assistir ${featured.title}`}
              className="group relative block w-full cursor-pointer text-left"
            >
              <VideoPoster
                video={featured}
                className="aspect-video lg:aspect-auto lg:h-full lg:min-h-[280px]"
              >
                <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-brand-200 px-2.5 py-1 text-[10px] font-bold text-brand-900">
                  <Sparkles size={11} /> Em destaque
                </span>
                <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-md bg-ink/75 px-1.5 py-0.5 text-[10px] font-semibold text-cream">
                  <Clock size={10} /> {featured.duration}
                </span>
                <span className="absolute inset-0 grid place-items-center">
                  <span className="grid size-16 place-items-center rounded-full bg-cream/90 text-brand-800 shadow-pop ring-4 ring-ink/10 transition group-hover:scale-105">
                    <Play size={24} className="ml-0.5 fill-brand-800" />
                  </span>
                </span>
              </VideoPoster>
            </button>

            <div className="flex flex-col justify-center p-5 sm:p-6">
              <span
                className={cn(
                  "inline-flex w-fit items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold",
                  VIDEO_CATEGORIES[featured.category].badgeClass,
                )}
              >
                {(() => {
                  const Icon = VIDEO_CATEGORIES[featured.category].icon;
                  return <Icon size={11} />;
                })()}
                {VIDEO_CATEGORIES[featured.category].label}
              </span>

              <h2 className="mt-2 font-display text-xl leading-tight font-semibold tracking-tight text-ink sm:text-2xl">
                {featured.title}
              </h2>
              <p className="mt-2 line-clamp-3 text-[12.5px] leading-relaxed text-muted">
                {featured.description}
              </p>

              <div className="mt-3 flex items-center gap-2">
                <Avatar
                  name={featured.author.name}
                  seed={featured.author.avatarSeed}
                  size={32}
                />
                <div className="min-w-0">
                  <p className="truncate text-[12.5px] font-semibold text-ink">
                    {featured.author.name}
                  </p>
                  <p className="text-[10.5px] text-muted">
                    <Eye size={10} className="inline" />{" "}
                    {formatNumber(featured.views)} visualizações · {featured.date}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <Button size="sm" onClick={() => openVideo(featured)}>
                  <Play size={14} /> Assistir agora
                </Button>
                <Button
                  size="sm"
                  variant={savedVideos.includes(featured.id) ? "soft" : "secondary"}
                  onClick={() => toggleSave(featured)}
                >
                  <Bookmark
                    size={14}
                    className={
                      savedVideos.includes(featured.id) ? "fill-brand-600" : ""
                    }
                  />
                  {savedVideos.includes(featured.id) ? "Salvo" : "Salvar"}
                </Button>
              </div>
            </div>
          </div>
        </article>
      ) : null}

      <div className="flex items-end justify-between gap-3 pt-1">
        <div>
          <h2 className="font-display text-lg leading-tight font-semibold tracking-tight text-ink">
            {heading}
          </h2>
          <p className="mt-0.5 text-[11.5px] text-muted">{subheading}</p>
        </div>
        {term.trim() ? (
          <button
            type="button"
            onClick={() => setTerm("")}
            className="cursor-pointer text-[11px] font-semibold text-brand-700 hover:underline"
          >
            Limpar busca
          </button>
        ) : null}
      </div>

      {results.length === 0 ? (
        <div className="card flex flex-col items-center px-6 py-14 text-center">
          <span className="grid size-12 place-items-center rounded-full bg-brand-50 text-brand-700">
            <Clapperboard size={22} />
          </span>
          <p className="mt-3 font-display text-lg font-semibold text-ink">
            Nenhum vídeo encontrado
          </p>
          <p className="mt-1 max-w-sm text-sm text-muted">
            Tente buscar por outro termo ou escolha outra categoria.
          </p>
          <Button
            variant="secondary"
            size="sm"
            className="mt-4"
            onClick={() => {
              setTerm("");
              setTab("todos");
            }}
          >
            Limpar filtros
          </Button>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {results.map((video) => (
            <VideoCard
              key={video.id}
              video={video}
              liked={likedVideos.includes(video.id)}
              saved={savedVideos.includes(video.id)}
              onOpen={openVideo}
              onToggleSave={toggleSave}
            />
          ))}
        </div>
      )}

      {activeVideo ? (
        <VideoModal
          video={activeVideo}
          liked={likedVideos.includes(activeVideo.id)}
          saved={savedVideos.includes(activeVideo.id)}
          onClose={closeVideo}
          onToggleLike={() => toggleLike(activeVideo)}
          onToggleSave={() => toggleSave(activeVideo)}
          onShare={() => toast("Link do vídeo copiado")}
        />
      ) : null}
    </div>
  );
}
