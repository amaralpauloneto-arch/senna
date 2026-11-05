import { cn } from "../../lib/utils";

export function LogoMark({ size = 40, className }) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      role="img"
      aria-label="S"
      className={cn("shrink-0", className)}
    >
      <rect width="100" height="100" rx="24" fill="#8d6412" />
      <path
        d="M66 30 C66 21 55 19 47 23 C37 28 37 42 47 48 C57 54 57 66 47 72 C39 76 33 72 33 66"
        fill="none"
        stroke="#fffaf0"
        strokeWidth="11"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Logo({ size = 40, className, showWordmark = false }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark size={size} />
      {showWordmark && (
        <span className="font-display text-[1.35rem] leading-none font-semibold tracking-tight text-ink">
          S
        </span>
      )}
    </span>
  );
}
