import { Link } from "react-router-dom";
import { LogoMark } from "../ui/Logo";

const LINKS = [
  ["Sobre", "/sobre#sobre"],
  ["Acessibilidade", "/sobre#acessibilidade"],
  ["Central de ajuda", "/sobre#ajuda"],
  ["Privacidade", "/sobre#privacidade"],
  ["Termos", "/sobre#termos"],
];

export function SiteFooter() {
  return (
    <footer className="px-2 pb-4">
      <div className="flex flex-wrap gap-x-4 gap-y-1.5">
        {LINKS.map(([label, to]) => (
          <Link
            key={label}
            to={to}
            className="text-[11px] font-medium text-muted transition hover:text-brand-700"
          >
            {label}
          </Link>
        ))}
        <Link
          to="/configuracoes"
          className="text-[11px] font-medium text-muted transition hover:text-brand-700"
        >
          Configurações
        </Link>
      </div>
      <div className="mt-3 flex items-center gap-2">
        <LogoMark size={16} />
        <p className="text-[11px] text-muted">© 2026 Rede do Músico · Músicos, eventos e aulas</p>
      </div>
    </footer>
  );
}
