import { Link } from "react-router-dom";
import { TrendingUp } from "lucide-react";
import { useAppState } from "../../store/app-context";

export function TrendsCard() {
  const { trends } = useAppState();

  return (
    <section className="card overflow-hidden">
      <header className="flex items-center justify-between px-4 pt-4 pb-2">
        <div>
          <h2 className="font-display text-[15px] leading-tight font-semibold tracking-tight text-ink">
            Tendências para você
          </h2>
          <p className="mt-0.5 text-[11px] text-muted">Assuntos do seu setor</p>
        </div>
        <TrendingUp size={16} className="text-brand-600" />
      </header>

      <ul className="pb-1.5">
        {trends.map((trend) => (
          <li key={trend.tag}>
            <Link
              to="/"
              className="flex items-start gap-3 px-4 py-2.5 transition hover:bg-brand-50/60"
            >
              <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg bg-brand-50 font-display text-sm font-semibold text-brand-700">
                #
              </span>
              <span className="min-w-0">
                <span className="block truncate text-[13px] font-semibold text-ink">
                  {trend.tag}
                </span>
                <span className="block text-[11px] text-muted">{trend.posts}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
