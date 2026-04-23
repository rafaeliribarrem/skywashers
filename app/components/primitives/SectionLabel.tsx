import type { ReactNode } from "react";

export type SectionLabelTone = "orange" | "primary";

export default function SectionLabel({
  children,
  tone = "primary",
  className = "",
}: {
  children: ReactNode;
  tone?: SectionLabelTone;
  className?: string;
}) {
  const color =
    tone === "orange" ? "text-section-orange" : "text-primary";

  return (
    <p
      className={`font-medium tracking-normal [font-size:var(--fs-lg)] [line-height:var(--lh-normal)] ${color} ${className}`}
    >
      {children}
    </p>
  );
}
