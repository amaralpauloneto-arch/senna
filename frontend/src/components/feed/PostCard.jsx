import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  Bookmark,
  Check,
  EyeOff,
  Globe2,
  Link2,
  MessageCircle,
  MoreHorizontal,
  Plus,
  Repeat2,
  Send,
  ThumbsUp,
} from "lucide-react";
import { Avatar } from "../ui/Avatar";
import { Artwork } from "../ui/Artwork";
import { IconButton } from "../ui/Button";
import { useToast } from "../ui/toast-context";
import { useAppActions, useAppState } from "../../store/app-context";
import { cn, formatNumber } from "../../lib/utils";

function renderRichText(text) {
  return text.split(/(#[\p{L}\p{N}_]+)/gu).map((chunk, index) => {
    if (chunk.startsWith("#")) {
      return (
        <Link
          key={index}
          to="/"
          className="font-semibold text-brand-700 hover:underline"
        >
          {chunk}
        </Link>
      );
    }
    return <span key={index}>{chunk}</span>;
  });
}

function FollowButton({ name }) {
  const [following, setFollowing] = useState(false);
  return (
    <button
      type="button"
      onClick={() => setFollowing((value) => !value)}
      className={cn(
        "flex shrink-0 cursor-pointer items-center gap-1 rounded-full px-2 py-1 text-[11px] font-bold transition",
        following ? "text-muted hover:bg-cream-deep" : "text-brand-700 hover:bg-brand-50",
      )}
      aria-label={following ? `Deixar de seguir ${name}` : `Seguir ${name}`}
    >
      {following ? <Check size={13} /> : <Plus size={13} />}
      {following ? "Seguindo" : "Seguir"}
    </button>
  );
}

function Poll({ poll }) {
  const [votedIndex, setVotedIndex] = useState(poll.votedIndex);
  const total = poll.totalVotes + (votedIndex !== null ? 1 : 0);
  const hasVoted = votedIndex !== null;

  return (
    <div className="mt-3 px-4">
      <p className="text-[13px] font-semibold text-ink">{poll.question}</p>
      <ul className="mt-2.5 space-y-2">
        {poll.options.map((option, index) => {
          const votes = option.votes + (votedIndex === index ? 1 : 0);
          const percent = Math.round((votes / total) * 100);
          const selected = votedIndex === index;

          return (
            <li key={option.label}>
              <button
                type="button"
                onClick={() => setVotedIndex(index)}
                className={cn(
                  "relative w-full cursor-pointer overflow-hidden rounded-lg border px-3 py-2 text-left transition",
                  selected
                    ? "border-brand-600 bg-brand-50/60"
                    : "border-line-strong bg-white hover:border-brand-300 hover:bg-brand-50/40",
                )}
              >
                {hasVoted && (
                  <span
                    className={cn(
                      "absolute inset-y-0 left-0 transition-all duration-500",
                      selected ? "bg-brand-200/70" : "bg-cream-deep/80",
                    )}
                    style={{ width: `${percent}%` }}
                  />
                )}
                <span className="relative flex items-center justify-between gap-3">
                  <span className="flex items-center gap-2 text-[12.5px] font-medium text-ink">
                    {selected && <Check size={13} className="text-brand-700" strokeWidth={3} />}
                    {option.label}
                  </span>
                  {hasVoted && (
                    <span className="text-[11px] font-bold text-brand-700">{percent}%</span>
                  )}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <p className="mt-2 text-[11px] text-muted">
        {formatNumber(total)} votos · {poll.duration}
        {!hasVoted && " · Vote para ver os resultados"}
      </p>
    </div>
  );
}

export function PostCard({ post, index = 0 }) {
  const { likedPosts, savedPosts, user } = useAppState();
  const { toggleLikedPost, toggleSavedPost } = useAppActions();
  const [menuOpen, setMenuOpen] = useState(false);
  const [commentsOpen, setCommentsOpen] = useState(false);
  const [comments, setComments] = useState(post.topComment ? [post.topComment] : []);
  const [draft, setDraft] = useState("");
  const inputRef = useRef(null);
  const toast = useToast();

  const liked = likedPosts.includes(post.id);
  const saved = savedPosts.includes(post.id);
  const likes = post.likes;

  const commentCount = post.comments + (comments.length - (post.topComment ? 1 : 0));

  // Escape fecha o menu de opções da publicação.
  useEffect(() => {
    if (!menuOpen) return undefined;

    const onKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const toggleLike = () => toggleLikedPost(post.id);

  const submitComment = (event) => {
    event.preventDefault();
    if (!draft.trim()) return;
    setComments((current) => [
      ...current,
      { author: user.name, text: draft.trim(), avatarSeed: user.avatarSeed, likes: 0 },
    ]);
    setDraft("");
    toast("Comentário publicado");
  };

  const openComments = () => {
    setCommentsOpen(true);
    window.setTimeout(() => inputRef.current?.focus(), 50);
  };

  const menuActions = useMemo(
    () => [
      {
        label: saved ? "Remover dos salvos" : "Salvar publicação",
        icon: Bookmark,
        message: saved ? "Publicação removida dos seus itens" : "Publicação salva nos seus itens",
        action: () => {
          toggleSavedPost(post.id);
          toast(saved ? "Publicação removida dos seus itens" : "Publicação salva nos seus itens");
        },
      },
      {
        label: "Copiar link",
        icon: Link2,
        message: "Link copiado para a área de transferência",
        action: () => toast("Link copiado para a área de transferência"),
      },
      {
        label: "Não tenho interesse",
        icon: EyeOff,
        message: "Vamos mostrar menos conteúdos assim",
        action: () => toast("Vamos mostrar menos conteúdos assim"),
      },
    ],
    [saved, post.id, toggleSavedPost, toast],
  );

  return (
    <article
      className="card rise overflow-hidden"
      style={{ animationDelay: `${Math.min(index, 4) * 60}ms` }}
    >
      <header className="flex items-start gap-3 px-4 pt-4">
        <Link to={`/perfil/${post.author.id}`} className="shrink-0">
          <Avatar name={post.author.name} seed={post.author.avatarSeed} size={44} />
        </Link>

        <div className="min-w-0 flex-1">
          <Link
            to={`/perfil/${post.author.id}`}
            className="block truncate text-sm font-semibold text-ink transition hover:text-brand-700"
          >
            {post.author.name}
          </Link>
          <p className="truncate text-[11.5px] text-muted">{post.author.headline}</p>
          <p className="mt-0.5 flex items-center gap-1 text-[11px] text-muted">
            {post.time} · <Globe2 size={11} />
          </p>
        </div>

        <FollowButton name={post.author.name} />

        <div className="relative">
          <IconButton
            label="Opções da publicação"
            onClick={() => setMenuOpen((value) => !value)}
            className="-mt-1 -mr-1"
          >
            <MoreHorizontal size={18} />
          </IconButton>

          {menuOpen && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} aria-hidden="true" />
              <div className="rise absolute top-full right-0 z-20 w-56 overflow-hidden rounded-xl border border-line bg-white p-1.5 shadow-pop">
                {menuActions.map(({ label, icon: Icon, action }) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      action();
                    }}
                    className="flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13px] font-medium text-ink-soft transition hover:bg-brand-50 hover:text-brand-700"
                  >
                    <Icon size={15} /> {label}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </header>

      <div className="px-4 pt-2.5">
        <p className="text-[14px] leading-relaxed whitespace-pre-line text-ink-soft">
          {renderRichText(post.text)}
        </p>
        {post.tags?.length ? (
          <div className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1">
            {post.tags.map((tag) => (
              <Link
                key={tag}
                to="/"
                className="text-[12px] font-semibold text-brand-700 hover:underline"
              >
                #{tag}
              </Link>
            ))}
          </div>
        ) : null}
      </div>

      {post.imageUrl || post.artwork ? (
        <Link to={`/perfil/${post.author.id}`} className="mt-3 block">
          {post.imageUrl ? (
            <img
              src={post.imageUrl}
              alt={post.imageLabel || post.artworkLabel || "Imagem da publicação"}
              className="w-full object-cover rounded-xl border border-line/40 shadow-sm"
              loading="lazy"
            />
          ) : (
            <Artwork variant={post.artwork} label={post.artworkLabel} className="w-full" />
          )}
        </Link>
      ) : null}

      {post.poll && <Poll poll={post.poll} />}

      <div className="border-t border-line/80" />

      <div className="flex items-center justify-between gap-2 px-3 py-3">
        <button
          type="button"
          onClick={toggleLike}
          className={cn(
            "flex cursor-pointer items-center gap-1.5 rounded-lg px-2 py-1.5 text-[11.5px] font-semibold transition",
            liked
              ? "text-brand-700 bg-brand-50/60"
              : "text-muted hover:bg-brand-50 hover:text-brand-700",
          )}
        >
          <ThumbsUp size={14} strokeWidth={2.2} className={liked ? "fill-brand-600" : ""} />
          <span className={liked ? "font-bold" : "font-medium"}>{formatNumber(likes)}</span>
        </button>
        <button
          type="button"
          onClick={openComments}
          className="flex cursor-pointer items-center gap-1.5 rounded-lg px-2 py-1.5 text-[11.5px] font-semibold text-muted transition hover:bg-brand-50 hover:text-brand-700"
        >
          <MessageCircle size={14} strokeWidth={2} />
          <span className="font-medium">{formatNumber(commentCount)}</span> comentários
        </button>
        <button
          type="button"
          className="flex cursor-pointer items-center gap-1.5 rounded-lg px-2 py-1.5 text-[11.5px] font-semibold text-muted transition hover:bg-brand-50 hover:text-brand-700"
          onClick={() => toast("Publicação repostada na sua rede")}
        >
          <Repeat2 size={14} strokeWidth={2} />
          <span className="font-medium">{formatNumber(post.reposts)}</span> reposts
        </button>
        <button
          type="button"
          className="flex cursor-pointer items-center gap-1.5 rounded-lg px-2 py-1.5 text-[11.5px] font-semibold text-muted transition hover:bg-brand-50 hover:text-brand-700"
          onClick={() => toast("Link enviado por mensagem")}
        >
          <Send size={14} strokeWidth={2} />
          <span>Enviar</span>
        </button>
      </div>

      {commentsOpen && (
        <div className="border-t border-line/80 bg-cream/40 px-4 py-3">
          <ul className="space-y-3">
            {comments.map((comment, i) => (
              <li key={`${comment.author}-${i}`} className="flex items-start gap-2.5">
                <Avatar name={comment.author} seed={comment.avatarSeed ?? 2} size={30} />
                <div className="min-w-0 flex-1 rounded-xl bg-white px-3 py-2">
                  <p className="text-[12px] leading-tight font-semibold text-ink">{comment.author}</p>
                  <p className="mt-0.5 text-[12.5px] leading-relaxed text-ink-soft">{comment.text}</p>
                </div>
              </li>
            ))}
          </ul>

          <form onSubmit={submitComment} className="mt-3 flex items-center gap-2">
            <Avatar name={user.name} seed={user.avatarSeed} size={30} />
            <input
              ref={inputRef}
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Adicione um comentário..."
              className="field h-9 flex-1 rounded-full py-0"
              aria-label="Adicionar comentário"
            />
            <button
              type="submit"
              disabled={!draft.trim()}
              className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-full bg-brand-600 text-cream transition hover:bg-brand-700 disabled:opacity-40"
              aria-label="Enviar comentário"
            >
              <Send size={15} />
            </button>
          </form>
        </div>
      )}
    </article>
  );
}


