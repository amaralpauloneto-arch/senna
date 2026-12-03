import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Bookmark, Calendar, Clapperboard, MapPin, Trash2, Wallet } from "lucide-react";
import { PostCard } from "../components/feed/PostCard";
import { Segmented } from "../components/ui/Segmented";
import { Button, IconButton } from "../components/ui/Button";
import { VideoCard } from "../components/videos/VideoCard";
import { useToast } from "../components/ui/toast-context";
import { useAppActions, useAppState } from "../store/app-context";
import { cn } from "../lib/utils";

const TONES = {
  brown: "bg-brand-600 text-cream",
  amber: "bg-brand-500 text-cream",
  sand: "bg-brand-200 text-brand-900",
};

export function Saved() {
  const { posts, events, videos, savedPosts, savedEvents, savedVideos, likedVideos } =
    useAppState();
  const { toggleSavedPost, toggleSavedEvent, toggleSavedVideo } = useAppActions();
  const [tab, setTab] = useState("publicacoes");
  const toast = useToast();
  const navigate = useNavigate();

  const savedPostItems = posts.filter((post) => savedPosts.includes(post.id));
  const savedEventItems = events.filter((event) => savedEvents.includes(event.id));
  const savedVideoItems = videos.filter((video) => savedVideos.includes(video.id));

  const removePost = (id) => {
    toggleSavedPost(id);
    toast("Publicação removida dos itens salvos");
  };

  const removeEvent = (id) => {
    toggleSavedEvent(id);
    toast("Evento removido dos itens salvos");
  };

  const removeVideo = (video) => {
    toggleSavedVideo(video.id);
    toast("Vídeo removido dos itens salvos");
  };

  return (
    <div className="mx-auto max-w-[860px] space-y-4">
      <header>
        <p className="flex items-center gap-1.5 text-[10px] font-bold tracking-[0.16em] text-brand-700 uppercase">
          <Bookmark size={12} /> Sua biblioteca
        </p>
        <h1 className="mt-1.5 font-display text-[1.8rem] leading-tight font-semibold tracking-tight text-ink">
          Itens salvos
        </h1>
        <p className="mt-1 text-sm text-muted">
          Publicações, eventos e vídeos que você guardou para ver depois.
        </p>
      </header>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <Segmented
          options={[
            { value: "publicacoes", label: "Publicações", count: savedPostItems.length },
            { value: "eventos", label: "Eventos", count: savedEventItems.length },
            { value: "videos", label: "Vídeos", count: savedVideoItems.length },
          ]}
          value={tab}
          onChange={setTab}
        />
        <span className="text-[11px] text-muted">Visível apenas para você</span>
      </div>

      {tab === "publicacoes" && (
        <div className="space-y-3">
          {savedPostItems.length === 0 ? (
            <EmptySaved
              title="Nenhuma publicação salva"
              description="Toque no menu ··· de uma publicação e escolha “Salvar”."
            />
          ) : (
            savedPostItems.map((post, index) => (
              <div key={post.id} className="space-y-1.5">
                <div className="flex items-center justify-between px-1.5">
                  <span className="text-[11px] text-muted">Salvo na sua biblioteca</span>
                  <button
                    type="button"
                    onClick={() => removePost(post.id)}
                    className="flex cursor-pointer items-center gap-1 text-[11px] font-semibold text-muted transition hover:text-brand-700"
                  >
                    <Trash2 size={12} /> Remover
                  </button>
                </div>
                <PostCard post={post} index={index} />
              </div>
            ))
          )}
        </div>
      )}

      {tab === "eventos" && (
        <div className="space-y-3">
          {savedEventItems.length === 0 ? (
            <EmptySaved
              title="Nenhum evento salvo"
              description="Use o ícone de marcador nos eventos para guardá-los aqui."
              icon={Calendar}
            />
          ) : (
            savedEventItems.map((event) => (
              <article key={event.id} className="card flex items-start gap-3.5 p-4">
                <span
                  className={cn(
                    "grid size-11 shrink-0 place-items-center rounded-xl font-display text-[12px] font-semibold",
                    TONES[event.tone],
                  )}
                >
                  {event.logo}
                </span>
                <div className="min-w-0 flex-1">
                  <Link
                    to="/eventos"
                    className="font-display text-base leading-tight font-semibold tracking-tight text-ink hover:text-brand-700"
                  >
                    {event.title}
                  </Link>
                  <p className="mt-1 flex flex-wrap items-center gap-x-2 text-[12px] text-muted">
                    {event.artist}
                    <span className="text-line-strong">·</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin size={11} /> {event.location}
                    </span>
                    <span className="text-line-strong">·</span>
                    {event.date}
                  </p>
                  <p className="mt-1.5 text-[12px] font-semibold text-brand-700">
                    <Wallet size={12} /> {event.price}
                  </p>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <IconButton label="Remover dos salvos" onClick={() => removeEvent(event.id)}>
                    <Trash2 size={15} />
                  </IconButton>
                  <Button as={Link} to="/eventos" size="xs" variant="secondary">
                    Ver evento
                  </Button>
                </div>
              </article>
            ))
          )}
        </div>
      )}

      {tab === "videos" && (
        <div>
          {savedVideoItems.length === 0 ? (
            <EmptySaved
              title="Nenhum vídeo salvo"
              description="Use o ícone de marcador nos vídeos para guardá-los aqui."
              icon={Clapperboard}
              to="/videos"
              action="Explorar vídeos"
            />
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {savedVideoItems.map((video) => (
                <VideoCard
                  key={video.id}
                  video={video}
                  liked={likedVideos.includes(video.id)}
                  saved
                  onOpen={(item) => navigate(`/videos?video=${item.id}`)}
                  onToggleSave={removeVideo}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function EmptySaved({ title, description, icon: Icon, to = "/", action = "Explorar o feed" }) {
  return (
    <div className="card flex flex-col items-center px-6 py-14 text-center">
      <span className="grid size-12 place-items-center rounded-full bg-brand-50 text-brand-700">
        <Icon size={22} />
      </span>
      <p className="mt-3 font-display text-lg font-semibold text-ink">{title}</p>
      <p className="mt-1 max-w-sm text-sm text-muted">{description}</p>
      <Button as={Link} to={to} variant="secondary" size="sm" className="mt-4">
        {action}
      </Button>
    </div>
  );
}
