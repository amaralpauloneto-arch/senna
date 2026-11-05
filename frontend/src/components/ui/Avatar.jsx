import { initials, cn } from "../../lib/utils";

const PALETTES = [
  { from: "#8d6412", to: "#c08418", text: "#fff7e6" },
  { from: "#6e4e0d", to: "#a86601", text: "#fff7e6" },
  { from: "#a86601", to: "#d9a34f", text: "#fff7e6" },
  { from: "#4e3607", to: "#8d6412", text: "#fff7e6" },
  { from: "#c08418", to: "#ebbd7a", text: "#3a2604" },
  { from: "#8c4a1e", to: "#c08418", text: "#fff7e6" },
  { from: "#332304", to: "#6e4e0d", text: "#fff7e6" },
  { from: "#b4763a", to: "#ebbd7a", text: "#3a2604" },
  { from: "#5c4310", to: "#a86601", text: "#fff7e6" },
  { from: "#8d6412", to: "#ebbd7a", text: "#3a2604" },
  { from: "#4a3406", to: "#a86601", text: "#fff7e6" },
  { from: "#a86601", to: "#ebbd7a", text: "#3a2604" },
];

export function Avatar({
  name = "",
  seed = 0,
  size = 40,
  className,
  ring = false,
  online = false,
  badge,
}) {
  const palette = PALETTES[Math.abs(seed) % PALETTES.length];

  return (
    <span
      className={cn("relative inline-flex shrink-0 rounded-full", className)}
      style={{ width: size, height: size }}
    >
      <span
        aria-hidden="true"
        className={cn(
          "flex h-full w-full items-center justify-center overflow-hidden rounded-full font-display font-semibold tracking-tight select-none",
          ring && "ring-2 ring-white",
        )}
        style={{
          background: `radial-gradient(120% 120% at 20% 0%, ${palette.to} 0%, ${palette.from} 78%)`,
          color: palette.text,
          fontSize: Math.max(10, Math.round(size * 0.36)),
          boxShadow:
            "inset 0 1px 0 rgba(255,255,255,0.18), inset 0 -12px 24px rgba(35,20,0,0.16)",
        }}
      >
        {initials(name)}
      </span>

      {online && (
        <span
          className="absolute right-0 bottom-0 rounded-full border-2 border-white bg-[#3f8f5a]"
          style={{ width: Math.max(9, size * 0.24), height: Math.max(9, size * 0.24) }}
        />
      )}

      {badge && (
        <span className="absolute -top-1 -right-1 grid size-4 place-items-center rounded-full bg-brand-600 text-[9px] font-bold text-cream">
          {badge}
        </span>
      )}
    </span>
  );
}
