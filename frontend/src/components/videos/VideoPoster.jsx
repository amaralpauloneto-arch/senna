import { useState } from "react";
import { Artwork } from "../ui/Artwork";
import { cn } from "../../lib/utils";

/**
 * Pôster do vídeo com fallback local: usa a miniatura real do vídeo quando
 * disponível e, se a rede falhar, mantém a arte SVG da identidade visual.
 */
export function VideoPoster({ video, className, children }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={cn("relative overflow-hidden bg-brand-100", className)}>
      <Artwork variant={video.seed} className="absolute inset-0" />

      {!failed && video.poster ? (
        <img
          src={video.poster}
          alt=""
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : null}

      <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/10 to-transparent" />
      {children}
    </div>
  );
}
