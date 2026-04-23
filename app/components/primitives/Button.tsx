import type { MouseEventHandler, ReactNode } from "react";

export type ButtonVariant = "primary" | "primaryNav" | "ghost";

function variantClasses(variant: ButtonVariant): string {
  const base =
    "inline-flex items-center justify-center rounded font-medium transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-light";

  switch (variant) {
    case "primary":
      return `${base} bg-primary text-white hover:brightness-95 [height:var(--btn-h)] [min-width:var(--btn-min-w)] [padding-inline:var(--btn-px)] [font-size:var(--fs-base)]`;
    case "primaryNav":
      return `${base} bg-primary uppercase tracking-normal text-white hover:brightness-95 [height:var(--btn-h)] [min-width:var(--btn-min-w)] [padding-inline:var(--btn-px-nav)] [padding-block:0.9375rem] [font-size:var(--fs-sm)]`;
    case "ghost":
      return `${base} border border-white/40 bg-transparent text-white hover:bg-white/10 [padding:var(--space-sm)_var(--space-md)] [font-size:var(--fs-base)]`;
    default: {
      const _exhaustive: never = variant;
      return _exhaustive;
    }
  }
}

export default function Button({
  variant = "primary",
  href,
  type = "button",
  className = "",
  children,
  onClick,
}: {
  variant?: ButtonVariant;
  href?: string;
  type?: "button" | "submit";
  className?: string;
  children: ReactNode;
  onClick?: MouseEventHandler<HTMLAnchorElement & HTMLButtonElement>;
}) {
  const cls = `${variantClasses(variant)} ${className}`.trim();

  if (href) {
    return (
      <a href={href} className={cls} onClick={onClick}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={cls} onClick={onClick}>
      {children}
    </button>
  );
}
