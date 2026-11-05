import { useId } from "react";
import { cn } from "../../lib/utils";

/**
 * Composições abstratas usadas como capas e imagens de publicação.
 * São SVGs locais — nada depende de imagens externas.
 */
export function Artwork({ variant = "orbit", className, label, children }) {
  const rawId = useId();
  const id = rawId.replace(/[:]/g, "");

  return (
    <div className={cn("relative overflow-hidden bg-brand-100", className)}>
      <svg
        viewBox="0 0 800 400"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        {variant === "orbit" && (
          <>
            <rect width="800" height="400" fill="#332304" />
            <circle cx="618" cy="196" r="150" fill="none" stroke="#ebbd7a" strokeWidth="1.5" opacity="0.55" />
            <circle cx="618" cy="196" r="108" fill="none" stroke="#ebbd7a" strokeWidth="1.5" opacity="0.3" />
            <circle cx="618" cy="196" r="66" fill="#a86601" />
            <circle cx="618" cy="196" r="22" fill="#ebbd7a" />
            <path d="M-40 330 C 160 330, 250 190, 470 210 S 760 90, 880 120" fill="none" stroke="#d9a34f" strokeWidth="2" opacity="0.4" />
            <path d="M-40 370 C 170 350, 280 240, 480 250 S 760 150, 880 170" fill="none" stroke="#ebbd7a" strokeWidth="1" opacity="0.22" />
            <circle cx="120" cy="96" r="3" fill="#ebbd7a" opacity="0.8" />
            <circle cx="176" cy="132" r="1.6" fill="#ebbd7a" opacity="0.5" />
            <circle cx="86" cy="170" r="1.6" fill="#ebbd7a" opacity="0.35" />
            {label && (
              <text
                x="86"
                y="300"
                fill="#fffaf0"
                opacity="0.9"
                fontFamily="Fraunces Variable, serif"
                fontSize="52"
                letterSpacing="-2"
              >
                {label}
              </text>
            )}
          </>
        )}

        {variant === "arches" && (
          <>
            <defs>
              <linearGradient id={`${id}-sand`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#f6e8cd" />
                <stop offset="100%" stopColor="#ebbd7a" />
              </linearGradient>
            </defs>
            <rect width="800" height="400" fill={`url(#${id}-sand)`} />
            <path d="M110 400V210a110 110 0 0 1 220 0v190Z" fill="#8d6412" />
            <path d="M360 400V250a90 90 0 0 1 180 0v150Z" fill="#a86601" opacity="0.85" />
            <path d="M570 400V300a60 60 0 0 1 120 0v100Z" fill="#332304" opacity="0.9" />
            <circle cx="220" cy="210" r="34" fill="#ebbd7a" />
            <circle cx="450" cy="250" r="26" fill="#f6e8cd" opacity="0.9" />
            <path d="M0 400h800" stroke="#332304" strokeWidth="2" opacity="0.2" />
          </>
        )}

        {variant === "lines" && (
          <>
            <rect width="800" height="400" fill="#f4ece0" />
            {Array.from({ length: 22 }).map((_, i) => {
              const heights = [70, 150, 110, 240, 180, 300, 130, 210, 90, 260];
              const h = heights[i % heights.length];
              const colors = ["#8d6412", "#a86601", "#ebbd7a"];
              return (
                <rect
                  key={i}
                  x={30 + i * 35}
                  y={400 - h - 40}
                  width="14"
                  height={h}
                  rx="7"
                  fill={colors[i % 3]}
                  opacity={i % 3 === 2 ? 0.9 : 0.85}
                />
              );
            })}
            <rect width="800" height="400" fill="none" stroke="#332304" strokeWidth="1" opacity="0.08" />
            <circle cx="660" cy="96" r="34" fill="#332304" />
            <path d="M646 96h28M660 82v28" stroke="#f4ece0" strokeWidth="2" strokeLinecap="round" />
          </>
        )}

        {variant === "rings" && (
          <>
            <rect width="800" height="400" fill="#8d6412" />
            {[180, 140, 100, 60].map((r, i) => (
              <circle
                key={r}
                cx="400"
                cy="200"
                r={r}
                fill="none"
                stroke="#ebbd7a"
                strokeWidth={i === 0 ? 1 : 1.5}
                opacity={0.18 + i * 0.12}
              />
            ))}
            <circle cx="400" cy="200" r="24" fill="#f6e8cd" />
            <circle cx="700" cy="330" r="90" fill="#a86601" opacity="0.5" />
            <circle cx="90" cy="60" r="120" fill="#4e3607" opacity="0.45" />
          </>
        )}

        {variant === "grid" && (
          <>
            <rect width="800" height="400" fill="#faf6ef" />
            {Array.from({ length: 17 }).map((_, row) =>
              Array.from({ length: 34 }).map((__, col) => (
                <circle
                  key={`${row}-${col}`}
                  cx={20 + col * 24}
                  cy={20 + row * 24}
                  r="1.8"
                  fill="#8d6412"
                  opacity="0.22"
                />
              )),
            )}
            <path d="M180 400V230a90 90 0 0 1 180 0v170Z" fill="#ebbd7a" />
            <circle cx="270" cy="250" r="42" fill="#a86601" />
            <circle cx="620" cy="130" r="70" fill="#a86601" opacity="0.25" />
          </>
        )}

        {variant === "wave" && (
          <>
            <rect width="800" height="400" fill="#4e3607" />
            <path d="M0 250 C 140 180, 260 330, 400 260 S 660 150, 800 220 V400 H0Z" fill="#8d6412" />
            <path d="M0 300 C 160 240, 300 380, 460 310 S 700 220, 800 280 V400 H0Z" fill="#a86601" opacity="0.9" />
            <path d="M0 350 C 180 310, 320 410, 500 360 S 720 300, 800 330 V400 H0Z" fill="#ebbd7a" />
            <circle cx="640" cy="110" r="46" fill="#ebbd7a" />
          </>
        )}

        {variant === "cover" && (
          <>
            <defs>
              <linearGradient id={`${id}-cover`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#332304" />
                <stop offset="55%" stopColor="#6e4e0d" />
                <stop offset="100%" stopColor="#a86601" />
              </linearGradient>
            </defs>
            <rect width="800" height="400" fill={`url(#${id}-cover)`} />
            <circle cx="700" cy="70" r="220" fill="none" stroke="#ebbd7a" strokeWidth="1" opacity="0.25" />
            <circle cx="700" cy="70" r="160" fill="none" stroke="#ebbd7a" strokeWidth="1" opacity="0.18" />
            <path d="M0 330 C 200 260, 330 380, 520 300 S 730 250, 800 280 V400 H0Z" fill="#8d6412" opacity="0.55" />
            <path d="M0 370 C 230 320, 380 400, 560 350 S 740 320, 800 340 V400 H0Z" fill="#ebbd7a" opacity="0.2" />
            <circle cx="120" cy="110" r="3" fill="#ebbd7a" opacity="0.7" />
            <circle cx="170" cy="150" r="1.5" fill="#ebbd7a" opacity="0.5" />
          </>
        )}
      </svg>
      {children}
    </div>
  );
}
