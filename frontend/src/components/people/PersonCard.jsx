import { Link } from "react-router-dom";
import { MapPin } from "lucide-react";
import { Artwork } from "../ui/Artwork";
import { Avatar } from "../ui/Avatar";
import { Button } from "../ui/Button";
import { ConnectButton } from "./ConnectButton";
import { pluralize } from "../../lib/utils";

const COVERS = ["cover", "orbit", "rings", "wave", "arches"];

export function PersonCard({ person, messageLabel = "Mensagem" }) {
  return (
    <article className="card flex h-full flex-col overflow-hidden">
      <Artwork variant={COVERS[person.avatarSeed % COVERS.length]} className="h-20 shrink-0" />

      <div className="flex flex-1 flex-col px-4 pb-4">
        <Link to={`/perfil/${person.id}`} className="-mt-8 w-fit">
          <Avatar name={person.name} seed={person.avatarSeed} size={64} ring />
        </Link>

        <Link
          to={`/perfil/${person.id}`}
          className="mt-2.5 font-display text-lg leading-tight font-semibold tracking-tight text-ink transition hover:text-brand-700"
        >
          {person.name}
        </Link>

        <p className="mt-1 line-clamp-2 text-[13px] leading-snug text-ink-soft">{person.headline}</p>

        <p className="mt-2 flex items-center gap-1 text-xs text-muted">
          <MapPin size={12} /> {person.location}
        </p>

        {person.mutual ? (
          <p className="mt-1.5 text-[11px] font-medium text-brand-700">
            {pluralize(person.mutual, "conexão em comum", "conexões em comum")}
          </p>
        ) : null}

        <div className="mt-auto flex w-full items-center gap-2 pt-4">
          <ConnectButton person={person} size="sm" className="flex-1" />
          <Button
            as={Link}
            to="/mensagens"
            variant="secondary"
            size="sm"
            aria-label={messageLabel}
            title={messageLabel}
            className="px-3"
          >
            Mensagem
          </Button>
        </div>
      </div>
    </article>
  );
}
