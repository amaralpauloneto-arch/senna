import { useState } from "react";
import { Link } from "react-router-dom";
import { Bookmark, BriefcaseBusiness, MapPin, Trash2 } from "lucide-react";
import { PostCard } from "../components/feed/PostCard";
import { Segmented } from "../components/ui/Segmented";
import { Button, IconButton } from "../components/ui/Button";
import { useToast } from "../components/ui/toast-context";
import { useAppActions, useAppState } from "../store/app-context";
import { cn } from "../lib/utils";

const TONES = {
  brown: "bg-brand-600 text-cream",
  amber: "bg-brand-500 text-cream",
  sand: "bg-brand-200 text-brand-900",
};

export function Saved() {
  const { posts, jobs, savedPosts, savedJobs } = useAppState();
  const { toggleSavedPost, toggleSavedJob } = useAppActions();
  const [tab, setTab] = useState("publicacoes");
  const toast = useToast();

  const savedPostItems = posts.filter((post) => savedPosts.includes(post.id));
  const savedJobItems = jobs.filter((job) => savedJobs.includes(job.id));

  const removePost = (id) => {
    toggleSavedPost(id);
    toast("Publicação removida dos itens salvos");
  };

  const removeJob = (id) => {
    toggleSavedJob(id);
    toast("Vaga removida dos itens salvos");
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
          Conteúdos e oportunidades que você guardou para ver depois.
        </p>
      </header>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <Segmented
          options={[
            { value: "publicacoes", label: "Publicações", count: savedPostItems.length },
            { value: "vagas", label: "Vagas", count: savedJobItems.length },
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

      {tab === "vagas" && (
        <div className="space-y-3">
          {savedJobItems.length === 0 ? (
            <EmptySaved
              title="Nenhuma vaga salva"
              description="Use o ícone de marcador nas vagas para guardá-las aqui."
            />
          ) : (
            savedJobItems.map((job) => (
              <article key={job.id} className="card flex items-start gap-3.5 p-4">
                <span
                  className={cn(
                    "grid size-11 shrink-0 place-items-center rounded-xl font-display text-[12px] font-semibold",
                    TONES[job.tone],
                  )}
                >
                  {job.logo}
                </span>
                <div className="min-w-0 flex-1">
                  <Link
                    to="/vagas"
                    className="font-display text-base leading-tight font-semibold tracking-tight text-ink hover:text-brand-700"
                  >
                    {job.title}
                  </Link>
                  <p className="mt-1 flex flex-wrap items-center gap-x-2 text-[12px] text-muted">
                    {job.company}
                    <span className="text-line-strong">·</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin size={11} /> {job.location}
                    </span>
                    <span className="text-line-strong">·</span>
                    {job.model}
                  </p>
                  <p className="mt-1.5 text-[12px] font-semibold text-brand-700">{job.salary}</p>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <IconButton label="Remover dos salvos" onClick={() => removeJob(job.id)}>
                    <Trash2 size={15} />
                  </IconButton>
                  <Button as={Link} to="/vagas" size="xs" variant="secondary">
                    Ver vaga
                  </Button>
                </div>
              </article>
            ))
          )}
        </div>
      )}
    </div>
  );
}

function EmptySaved({ title, description }) {
  return (
    <div className="card flex flex-col items-center px-6 py-14 text-center">
      <span className="grid size-12 place-items-center rounded-full bg-brand-50 text-brand-700">
        <BriefcaseBusiness size={22} />
      </span>
      <p className="mt-3 font-display text-lg font-semibold text-ink">{title}</p>
      <p className="mt-1 max-w-sm text-sm text-muted">{description}</p>
      <Button as={Link} to="/" variant="secondary" size="sm" className="mt-4">
        Explorar o feed
      </Button>
    </div>
  );
}
