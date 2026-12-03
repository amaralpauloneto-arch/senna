import { useRef, useState } from "react";
import { CalendarDays, FileText, ImagePlus, Send, Sparkles, Video, X } from "lucide-react";
import { Avatar } from "../ui/Avatar";
import { Button, IconButton } from "../ui/Button";
import { useToast } from "../ui/toast-context";
import { useAppState } from "../../store/app-context";
import { cn } from "../../lib/utils";

const ACTIONS = [
  { key: "photo", label: "Imagem", icon: ImagePlus },
  { key: "video", label: "Vídeo", icon: Video },
  { key: "event", label: "Evento", icon: CalendarDays },
  { key: "article", label: "Artigo", icon: FileText },
];

// Imagens temáticas de música para uso em publicações (Unsplash)
const MUSIC_IMAGES = [
  "https://images.unsplash.com/photo-1459749411477-64921f677f7e?w=800&h=450&fit=crop&q=80",
  "https://images.unsplash.com/photo-1535369724560-1044887472bd?w=800&h=450&fit=crop&q=80",
  "https://images.unsplash.com/photo-1569342756623-9c05871b8864?w=800&h=450&fit=crop&q=80",
  "https://images.unsplash.com/photo-1493224561414-6e61367a1e53?w=800&h=450&fit=crop&q=80",
  "https://images.unsplash.com/photo-1512445620917-730177710709?w=800&h=450&fit=crop&q=80",
  "https://images.unsplash.com/photo-1511378697364-7eb57a200e38?w=800&h=450&fit=crop&q=80",
];

export function Composer({ onPublish }) {
  const { user } = useAppState();
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [imageUrl, setImageUrl] = useState(null);
  const [sending, setSending] = useState(false);
  const inputRef = useRef(null);
  const toast = useToast();

  const expand = () => {
    setOpen(true);
    window.setTimeout(() => inputRef.current?.focus(), 40);
  };

  const reset = () => {
    setOpen(false);
    setText("");
    setImageUrl(null);
  };

  const handleAction = (key) => {
    if (key === "photo") {
      if (imageUrl) {
        setImageUrl(null);
        return;
      }
      setOpen(true);
      setImageUrl(MUSIC_IMAGES[Math.floor(Math.random() * MUSIC_IMAGES.length)]);
      window.setTimeout(() => inputRef.current?.focus(), 40);
      return;
    }
    const messages = {
      video: "Upload de vídeo estará disponível com o back-end",
      event: "Criação de eventos estará disponível em breve",
      article: "Editor de artigos estará disponível em breve",
    };
    toast(messages[key]);
  };

  const submit = () => {
    if (!text.trim()) return;
    setSending(true);
    window.setTimeout(() => {
      onPublish({ text: text.trim(), imageUrl });
      setSending(false);
      reset();
      toast("Publicação compartilhada com sua rede");
    }, 420);
  };

  return (
    <section className="card p-3.5 sm:p-4">
      <div className="flex items-start gap-3">
        <Avatar name={user.name} seed={user.avatarSeed} size={44} />

        {open ? (
          <div className="min-w-0 flex-1">
            <textarea
              ref={inputRef}
              rows={3}
              maxLength={3000}
              value={text}
              onChange={(event) => setText(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) submit();
              }}
              placeholder="Sobre o que você quer falar?"
              className="w-full resize-none bg-transparent text-[15px] leading-relaxed text-ink placeholder:text-muted focus:outline-none"
            />

            {imageUrl && (
              <div className="relative mt-1 overflow-hidden rounded-xl border border-line">
                <img
                  src={imageUrl}
                  alt="Imagem da publicação"
                  className="aspect-[16/9] w-full object-cover"
                  loading="lazy"
                />
                <IconButton
                  label="Remover imagem"
                  onClick={() => setImageUrl(null)}
                  className="absolute top-2 right-2 bg-white/95 shadow-sm hover:bg-white"
                >
                  <X size={15} />
                </IconButton>
              </div>
            )}

            <div className="mt-2 flex items-center justify-between gap-3">
              <span className="text-[11px] text-muted">
                {text.length}/3000 ·{" "}
                <span className="hidden sm:inline">Ctrl + Enter para publicar</span>
              </span>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm" onClick={reset}>
                  Cancelar
                </Button>
                <Button size="sm" onClick={submit} disabled={!text.trim() || sending}>
                  <Send size={14} /> {sending ? "Publicando..." : "Publicar"}
                </Button>
              </div>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={expand}
            className="h-11 flex-1 cursor-text rounded-full border border-line-strong bg-cream/50 px-4 text-left text-sm font-medium text-muted transition hover:border-brand-300 hover:bg-brand-50/50"
          >
            Comece uma publicação...
          </button>
        )}
      </div>

      {!open && (
        <div className="mt-3 flex items-center justify-between gap-1 border-t border-line/70 pt-2.5">
          {ACTIONS.map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              type="button"
              onClick={() => handleAction(key)}
              className={cn(
                "flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg px-2 py-2",
                "text-[12px] font-semibold text-ink-soft transition hover:bg-brand-50 hover:text-brand-700",
              )}
            >
              <Icon size={18} className="text-brand-600" />
              <span className="hidden sm:inline">{label}</span>
            </button>
          ))}
          <span className="mx-1 hidden h-6 w-px bg-line sm:block" />
          <div className="hidden items-center gap-1.5 rounded-lg bg-brand-50 px-2.5 py-1.5 text-[11px] font-semibold text-brand-700 sm:flex">
            <Sparkles size={13} /> Ideias para você
          </div>
        </div>
      )}
    </section>
  );
}
