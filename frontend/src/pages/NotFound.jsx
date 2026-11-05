import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { LogoMark } from "../components/ui/Logo";
import { Button } from "../components/ui/Button";

export function NotFound() {
  return (
    <div className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-ink px-6 text-center text-cream">
      <svg
        viewBox="0 0 800 600"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <circle cx="200" cy="120" r="240" fill="#8d6412" opacity="0.25" />
        <circle cx="650" cy="520" r="300" fill="#a86601" opacity="0.2" />
        {[120, 180, 240, 300].map((r) => (
          <circle
            key={r}
            cx="650"
            cy="520"
            r={r}
            fill="none"
            stroke="#ebbd7a"
            strokeOpacity="0.12"
          />
        ))}
      </svg>

      <div className="relative flex flex-col items-center">
        <LogoMark size={52} />
        <p className="mt-8 font-display text-[5rem] leading-none font-semibold tracking-tight text-brand-200">
          404
        </p>
        <h1 className="mt-3 font-display text-2xl font-semibold tracking-tight">
          Esta página saiu da rede
        </h1>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-cream/60">
          O link pode estar quebrado ou o conteúdo foi movido. Volte ao feed para continuar de onde
          parou.
        </p>
        <Button as={Link} to="/" variant="soft" size="md" className="mt-6">
          <ArrowLeft size={15} /> Voltar ao início
        </Button>
      </div>
    </div>
  );
}
