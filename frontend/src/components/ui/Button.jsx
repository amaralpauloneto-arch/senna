import { cn } from "../../lib/utils";

const VARIANTS = {
  primary:
    "bg-brand-600 text-cream hover:bg-brand-700 active:bg-brand-800 shadow-[0_1px_0_rgba(255,255,255,0.18)_inset]",
  dark: "bg-ink text-cream hover:bg-ink-soft",
  secondary:
    "bg-white text-ink border border-line-strong hover:bg-brand-50 hover:border-brand-300",
  soft: "bg-brand-50 text-brand-700 hover:bg-brand-100",
  ghost: "text-ink-soft hover:bg-brand-50 hover:text-brand-700",
  outline: "border border-brand-600 text-brand-700 hover:bg-brand-50",
  danger: "bg-white text-[#9a2f1d] border border-[#e6c6bd] hover:bg-[#fbeeea]",
};

const SIZES = {
  xs: "h-7 px-2.5 text-xs gap-1.5 rounded-lg",
  sm: "h-8 px-3 text-[0.8rem] gap-1.5 rounded-lg",
  md: "h-10 px-4 text-sm gap-2 rounded-xl",
  lg: "h-12 px-5 text-[0.95rem] gap-2 rounded-xl",
};

export function Button({
  as: Tag = "button",
  variant = "primary",
  size = "md",
  className,
  children,
  full,
  ...props
}) {
  return (
    <Tag
      className={cn(
        "inline-flex cursor-pointer items-center justify-center font-semibold whitespace-nowrap transition-all duration-150 disabled:cursor-not-allowed disabled:opacity-50",
        VARIANTS[variant],
        SIZES[size],
        full && "w-full",
        className,
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}

export function IconButton({ className, label, children, ...props }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={cn(
        "inline-flex size-9 cursor-pointer items-center justify-center rounded-full text-muted transition hover:bg-brand-50 hover:text-brand-700",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
