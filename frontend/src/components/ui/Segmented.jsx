import { cn } from "../../lib/utils";

export function Segmented({ options, value, onChange, className, size = "md" }) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-1 rounded-full border border-line bg-white p-1",
        className,
      )}
      role="tablist"
    >
      {options.map((option) => {
        const active = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(option.value)}
            className={cn(
              "cursor-pointer rounded-full font-semibold transition",
              size === "sm" ? "px-3 py-1.5 text-[11.5px]" : "px-4 py-1.5 text-xs",
              active
                ? "bg-brand-600 text-cream shadow-sm"
                : "text-muted hover:bg-brand-50 hover:text-brand-700",
            )}
          >
            {option.label}
            {option.count ? (
              <span className={cn("ml-1.5", active ? "text-cream/70" : "text-muted")}>
                {option.count}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
