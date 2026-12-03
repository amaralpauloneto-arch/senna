import { Bookmark, Clock, Eye, Heart, Play } from "lucide-react";
import { Avatar } from "../ui/Avatar";
import { IconButton } from "../ui/Button";
import { VideoPoster } from "./VideoPoster";
import { VIDEO_CATEGORIES } from "./video-meta";
import { cn, formatNumber } from "../../lib/utils";

export function VideoCard({ video, liked, saved, onOpen, onToggleSave }) {
  const meta = VIDEO_CATEGORIES[video.category];
  const CategoryIcon = meta.icon;
  const likes = video.likes + (liked ? 1 : 0);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-card transition duration-200 hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-pop">
      <div className="relative">
        <button
          type="button"
          onClick={() => onOpen(video)}
          aria-label={`Assistir ${video.title}`}
          className="block w-full cursor-pointer text-left"
        >
          <VideoPoster video={video} className="aspect-video">
            <span
              className={cn(
                "absolute top-2.5 left-2.5 inline-flex items-center gap-1 rounded-full px-2 py-1 text-[10px] font-bold",
                meta.badgeClass,
              )}
            >
              <CategoryIcon size={11} /> {meta.label}
            </span>

            <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-md bg-ink/75 px-1.5 py-0.5 text-[10px] font-semibold text-cream">
              <Clock size={10} /> {video.duration}
            </span>

            <span className="absolute inset-0 grid place-items-center">
              <span className="grid size-12 place-items-center rounded-full bg-cream/90 text-brand-800 shadow-pop ring-4 ring-ink/10 transition group-hover:scale-105">
                <Play size={18} className="ml-0.5 fill-brand-800" />
              </span>
            </span>
          </VideoPoster>
        </button>

        <IconButton
          label={saved ? "Remover dos salvos" : "Salvar vídeo"}
          onClick={() => onToggleSave(video)}
          className="absolute top-2 right-2 bg-ink/45 text-cream backdrop-blur hover:bg-ink/70 hover:text-cream"
        >
          <Bookmark
            size={15}
            className={saved ? "fill-brand-300 text-brand-300" : ""}
          />
        </IconButton>
      </div>

      <div className="flex flex-1 flex-col p-3.5">
        <button
          type="button"
          onClick={() => onOpen(video)}
          className="cursor-pointer text-left"
        >
          <h3 className="line-clamp-2 font-display text-[15px] leading-snug font-semibold tracking-tight text-ink transition group-hover:text-brand-700">
            {video.title}
          </h3>
        </button>

        <div className="mt-2.5 flex items-center gap-2">
          <Avatar name={video.author.name} seed={video.author.avatarSeed} size={24} />
          <span className="min-w-0 flex-1 truncate text-[11.5px] font-semibold text-ink-soft">
            {video.author.name}
          </span>
          <span className="text-[10.5px] text-muted">{video.date}</span>
        </div>

        <div className="mt-2 flex items-center gap-3 text-[10.5px] text-muted">
          <span className="inline-flex items-center gap-1">
            <Eye size={11} /> {formatNumber(video.views)}
          </span>
          <span className="inline-flex items-center gap-1">
            <Heart size={11} className={liked ? "fill-brand-600 text-brand-600" : ""} />
            {formatNumber(likes)}
          </span>
        </div>
      </div>
    </article>
  );
}
