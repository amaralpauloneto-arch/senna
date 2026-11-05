import { Link } from "react-router-dom";
import { Avatar } from "../ui/Avatar";
import { ConnectButton } from "./ConnectButton";
import { pluralize } from "../../lib/utils";

export function PersonRow({ person, showMutual = true }) {
  return (
    <article className="flex items-start gap-3">
      <Link to={`/perfil/${person.id}`} className="shrink-0">
        <Avatar name={person.name} seed={person.avatarSeed} size={44} />
      </Link>
      <div className="min-w-0 flex-1">
        <Link
          to={`/perfil/${person.id}`}
          className="block truncate text-sm font-semibold text-ink transition hover:text-brand-700"
        >
          {person.name}
        </Link>
        <p className="mt-0.5 line-clamp-2 text-xs leading-snug text-muted">{person.headline}</p>
        {showMutual && person.mutual ? (
          <p className="mt-1.5 text-[11px] font-medium text-brand-700">
            {pluralize(person.mutual, "conexão em comum", "conexões em comum")}
          </p>
        ) : null}
        <ConnectButton person={person} size="xs" className="mt-2.5" />
      </div>
    </article>
  );
}
