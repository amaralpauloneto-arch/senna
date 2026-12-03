import { useEffect, useState } from "react";
import {
  AlertTriangle,
  Bookmark,
  Clock,
  Eye,
  Heart,
  Share2,
  X,
} from "lucide-react";
import { Artwork } from "../ui/Artwork";
import { Avatar } from "../ui/Avatar";
import { Button, IconButton } from "../ui/Button";
import { VIDEO_CATEGORIES } from "./video-meta";
import { cn, formatNumber } from "../../lib/utils";

export function VideoModal({
  video,
  liked,
  saved,
  onClose,
  onToggleLike,
  onToggleSave,
  onShare,
}) {
  const [failed, setFailed] = useState(false);
  const meta = VIDEO_CATEGORIES[video.category];
  const CategoryIcon = meta.icon;
  const likes = video.likes + (liked ? 1 : 0);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-100 overflow-y-auto bg-ink/75 p-3 backdrop-blur-sm sm:p-6"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="video-modal-title"
        onClick={(event) => event.stopPropagation()}
        className="rise mx-auto my-4 w-full max-w-4xl overflow-hidden rounded-2xl border border-line bg-white shadow-pop sm:my-8"
      >
        <div className="relative aspect-video bg-ink">
          {failed ? (
            <div className="relative grid h-full place-items-center p-6 text-center">
              <Artwork variant={video.seed} className="absolute inset-0" />
              <div className="relative max-w-sm text-cream">
                <AlertTriangle size={28} className="mx-auto text-brand-200" />
                <p className="mt-2 font-display text-lg font-semibold">
                  Não foi possível carregar o vídeo
                </p>
                <p className="mt-1 text-xs leading-relaxed text-cream/70">
                  Verifique sua conexão e tente novamente. A arte de capa continua
                  disponível offline.
                </p>
              </div>
            </div>
          ) : (
            <video
              key={video.id}
              src={video.src}
              poster={video.poster}
              controls
              autoPlay
              playsInline
              referrerPolicy="no-referrer"
              onError={() => setFailed(true)}
              aria-label={video.title}
              className="h-full w-full bg-ink"
            />
          )}

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar vídeo"
            className="absolute top-3 right-3 grid size-9 cursor-pointer place-items-center rounded-full bg-ink/65 text-cream backdrop-blur transition hover:bg-ink/90"
          >
            <X size={17} />
          </button>
        </div>

        <div className="p-4 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0 flex-1">
              <span
                className={cn(
                  "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold",
                  meta.badgeClass,
                )}
              >
                <CategoryIcon size={11} /> {meta.label}
              </span>

              <h2
                id="video-modal-title"
                className="mt-2 font-display text-xl leading-tight font-semibold tracking-tight text-ink sm:text-2xl"
              >
                {video.title}
              </h2>

              <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11.5px] text-muted">
                <span className="inline-flex items-center gap-1">
                  <Eye size={12} /> {formatNumber(video.views)} visualizações
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock size={12} /> {video.duration}
                </span>
                <span>{video.date}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Button
                size="sm"
                variant={liked ? "primary" : "secondary"}
                onClick={onToggleLike}
              >
                <Heart size={14} className={liked ? "fill-cream" : ""} />
                {formatNumber(likes)}
              </Button>
              <Button
                size="sm"
                variant={saved ? "soft" : "secondary"}
                onClick={onToggleSave}
              >
                <Bookmark size={14} className={saved ? "fill-brand-600" : ""} />
                {saved ? "Salvo" : "Salvar"}
              </Button>
              <IconButton
                label="Compartilhar vídeo"
                onClick={onShare}
                className="border border-line-strong bg-white"
              >
                <Share2 size={15} />
              </IconButton>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-2.5 border-t border-line/70 pt-4">
            <Avatar
              name={video.author.name}
              seed={video.author.avatarSeed}
              size={36}
            />
            <div className="min-w-0">
              <p className="truncate text-[13px] font-semibold text-ink">
                {video.author.name}
              </p>
              <p className="truncate text-[11px] text-muted">{video.author.headline}</p>
            </div>
          </div>

          <p className="mt-3 text-[13px] leading-relaxed text-ink-soft">
            {video.description}
          </p>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {video.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-cream-deep/70 px-2 py-0.5 text-[10.5px] font-medium text-ink-soft"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
