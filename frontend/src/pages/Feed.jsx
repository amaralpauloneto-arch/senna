import { useState } from "react";
import { Link } from "react-router-dom";
import { Compass, Sparkles } from "lucide-react";
import { Composer } from "../components/feed/Composer";
import { PostCard } from "../components/feed/PostCard";
import { FeedSidebar } from "../components/feed/FeedSidebar";
import { TrendsCard } from "../components/feed/TrendsCard";
import { PeopleSuggestions } from "../components/people/PeopleSuggestions";
import { SiteFooter } from "../components/layout/SiteFooter";
import { Segmented } from "../components/ui/Segmented";
import { Button } from "../components/ui/Button";
import { useToast } from "../components/ui/toast-context";
import { useAppActions, useAppState, useConnectionIds } from "../store/app-context";

const TABS = [
  { value: "foryou", label: "Para você" },
  { value: "following", label: "Seguindo" },
];

export function Feed() {
  const { posts, people, user } = useAppState();
  const { publishPost } = useAppActions();
  const [tab, setTab] = useState("foryou");
  const toast = useToast();

  const connectedIds = useConnectionIds();

  const visible = tab === "following" ? posts.filter((post) => connectedIds.has(post.author.id)) : posts;

  const publish = ({ text, artwork }) => {
    publishPost({
      id: `post-${Date.now()}`,
      author: {
        id: user.id,
        name: user.name,
        headline: user.headline,
        avatarSeed: user.avatarSeed,
      },
      time: "agora",
      text,
      artwork,
      likes: 0,
      comments: 0,
      reposts: 0,
      liked: false,
    });
    setTab("foryou");
  };

  return (
    <div className="grid items-start gap-5 lg:grid-cols-[236px_minmax(0,1fr)] xl:grid-cols-[236px_minmax(0,1fr)_304px]">
      <FeedSidebar />

      <div className="min-w-0 space-y-3.5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl leading-tight font-semibold tracking-tight text-ink">
              Olá, {user.name.split(" ")[0]}
            </h1>
            <p className="mt-0.5 text-xs text-muted">
              Veja o que sua rede compartilhou hoje.
            </p>
          </div>
          <span className="hidden items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5 text-[11px] font-semibold text-muted sm:flex">
            <Sparkles size={13} className="text-brand-600" /> 12 novidades na sua rede
          </span>
        </div>

        <Composer onPublish={publish} />

        <div className="flex items-center justify-between gap-3 pt-1">
          <Segmented options={TABS} value={tab} onChange={setTab} />
          <button
            type="button"
            onClick={() => toast("Feed atualizado com as publicações mais recentes")}
            className="flex cursor-pointer items-center gap-1.5 text-[11px] font-semibold text-brand-700 hover:underline"
          >
            <Compass size={13} /> Explorar temas
          </button>
        </div>

        {visible.map((post, index) => (
          <PostCard key={post.id} post={post} index={index} />
        ))}

        {visible.length === 0 && (
          <div className="card px-6 py-12 text-center">
            <p className="font-display text-lg font-semibold text-ink">Nada por aqui ainda</p>
            <p className="mx-auto mt-1.5 max-w-xs text-sm text-muted">
              Conecte-se com mais pessoas para acompanhar as publicações de quem você segue.
            </p>
            <Button as={Link} to="/rede" size="sm" className="mt-4">
              Encontrar pessoas
            </Button>
          </div>
        )}

        <div className="flex flex-col items-center gap-1.5 py-4">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => toast("Você está em dia com a sua rede")}
          >
            Carregar mais publicações
          </Button>
          <span className="text-[10px] text-muted">
            Você viu todas as publicações das últimas 24 horas
          </span>
        </div>

        <div className="space-y-3 xl:hidden">
          <PeopleSuggestions people={people} limit={2} />
          <div className="grid gap-3 sm:grid-cols-2">
            <TrendsCard />
            <SiteFooter />
          </div>
        </div>
      </div>

      <aside className="sticky top-20 hidden space-y-3 xl:block">
        <PeopleSuggestions people={people} />
        <TrendsCard />
        <SiteFooter />
      </aside>
    </div>
  );
}
