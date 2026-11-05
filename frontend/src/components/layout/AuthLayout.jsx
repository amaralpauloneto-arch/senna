import { Link } from "react-router-dom";
import { LogoMark } from "../ui/Logo";

const SWATCHES = ["#332304", "#8d6412", "#a86601", "#ebbd7a", "#faf6ef"];

export function AuthLayout({ children }) {
  return (
    <div className="grid min-h-dvh bg-cream lg:grid-cols-[1.05fr_1fr]">
      <aside className="relative hidden overflow-hidden bg-ink p-12 text-cream lg:flex lg:flex-col lg:justify-between">
        <svg
          viewBox="0 0 800 900"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="auth-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#a86601" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#a86601" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="auth-line" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ebbd7a" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#ebbd7a" stopOpacity="0.05" />
            </linearGradient>
          </defs>
          <rect width="800" height="900" fill="#17120c" />
          <circle cx="640" cy="180" r="330" fill="url(#auth-glow)" />
          {Array.from({ length: 7 }).map((_, index) => (
            <circle
              key={index}
              cx="660"
              cy="820"
              r={140 + index * 78}
              fill="none"
              stroke="url(#auth-line)"
              strokeWidth="1"
            />
          ))}
          <path
            d="M-60 620 C 120 520, 260 700, 440 600 S 720 470, 900 540"
            fill="none"
            stroke="#ebbd7a"
            strokeOpacity="0.18"
            strokeWidth="1.5"
          />
          <text
            x="560"
            y="470"
            fill="#ebbd7a"
            fillOpacity="0.08"
            fontFamily="Fraunces Variable, serif"
            fontSize="560"
            fontWeight="600"
          >
            S
          </text>
        </svg>

        <div className="relative flex items-center justify-between">
          <Link to="/login" className="inline-flex items-center gap-3">
            <LogoMark size={40} />
          </Link>
          <span className="rounded-full border border-cream/15 px-3 py-1 text-[10px] font-bold tracking-[0.18em] text-brand-200 uppercase">
            Rede profissional
          </span>
        </div>

        <div className="relative max-w-lg">
          <h1 className="font-display text-[2.9rem] leading-[1.05] font-semibold tracking-tight">
            Sua carreira, em uma rede{" "}
            <span className="text-brand-200 italic">feita para você.</span>
          </h1>
          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-cream/65">
            Conecte-se a pessoas que constroem o que você admira, compartilhe o que aprende e
            encontre a próxima oportunidade — sem ruído.
          </p>

          <dl className="mt-9 grid grid-cols-3 gap-4 border-t border-cream/10 pt-6">
            {[
              ["12 mil+", "profissionais"],
              ["3,2 mil", "empresas"],
              ["48 mil", "conexões criadas"],
            ].map(([value, label]) => (
              <div key={label}>
                <dt className="font-display text-xl font-semibold text-brand-200">{value}</dt>
                <dd className="mt-0.5 text-[11px] text-cream/50">{label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative flex items-end justify-between gap-6">
          <figure className="max-w-xs rounded-2xl border border-cream/10 bg-cream/[0.04] p-4 backdrop-blur">
            <blockquote className="text-[13px] leading-relaxed text-cream/80 italic">
              “Em duas semanas encontrei o time com quem eu queria trabalhar. A conversa aqui é
              sobre trabalho de verdade.”
            </blockquote>
            <figcaption className="mt-3 flex items-center gap-2.5">
              <span className="grid size-8 place-items-center rounded-full bg-brand-600 text-[11px] font-bold text-cream">
                LS
              </span>
              <span className="text-[11px] leading-tight">
                <span className="block font-semibold text-cream">Larissa Souza</span>
                <span className="text-cream/45">Engenheira de dados · Orbit</span>
              </span>
            </figcaption>
          </figure>

          <div className="flex gap-1.5 pb-1">
            {SWATCHES.map((color) => (
              <span
                key={color}
                className="size-3.5 rounded-full ring-1 ring-cream/20"
                style={{ background: color }}
                title={color}
              />
            ))}
          </div>
        </div>
      </aside>

      <main className="flex items-center justify-center px-5 py-10 sm:px-8">
        <div className="w-full max-w-[400px]">
          <Link to="/login" className="mb-8 inline-flex items-center gap-2.5 lg:hidden">
            <LogoMark size={36} />
            <span className="font-display text-lg font-semibold tracking-tight">S</span>
          </Link>
          {children}
        </div>
      </main>
    </div>
  );
}
