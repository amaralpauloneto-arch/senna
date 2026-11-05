import { Link } from "react-router-dom";
import { UserPlus } from "lucide-react";
import { PersonRow } from "./PersonRow";

export function PeopleSuggestions({ title = "Pessoas que talvez você conheça", people = [], limit = 3 }) {
  return (
    <section className="card overflow-hidden">
      <header className="flex items-center justify-between gap-3 px-4 pt-4 pb-3">
        <h2 className="font-display text-[15px] leading-tight font-semibold tracking-tight text-ink">
          {title}
        </h2>
        <UserPlus size={15} className="shrink-0 text-muted" />
      </header>

      <div className="divide-y divide-line/70 border-t border-line/70">
        {people.slice(0, limit).map((person) => (
          <div key={person.id} className="px-4 py-3.5">
            <PersonRow person={person} />
          </div>
        ))}
      </div>

      <Link
        to="/rede"
        className="block border-t border-line/70 py-2.5 text-center text-xs font-semibold text-brand-700 transition hover:bg-brand-50/60"
      >
        Ver toda a rede
      </Link>
    </section>
  );
}
