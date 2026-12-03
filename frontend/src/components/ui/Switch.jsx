import { useId } from "react";
import { cn } from "../../lib/utils";

export function Switch({ checked, onChange, label, description, className, icon }) {
  const id = useId();

  return (
    <label
      htmlFor={id}
      className={cn("flex cursor-pointer items-start justify-between gap-4 py-3", className)}
    >
      {icon && (
        <span className="shrink-0 text-[13px]">
          {icon}
        </span>
      )}
      <span className="min-w-0">
        <span className="block text-[13px] font-semibold text-ink">{label}</span>
        {description && (
          <span className="mt-0.5 block text-[11.5px] leading-relaxed text-muted">{description}</span>
        )}
      </span>

      <span className="relative mt-0.5 shrink-0">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={(event) => onChange(event.target.checked)}
          className="peer sr-only"
        />
        <span className="block h-6 w-11 rounded-full bg-line-strong transition-colors peer-checked:bg-brand-600 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand-500" />
        <span className="pointer-events-none absolute top-0.5 left-0.5 size-5 rounded-full bg-white shadow-sm transition-transform peer-checked:translate-x-5" />
      </span>
    </label>
  );
}
