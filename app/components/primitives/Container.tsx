import type { ComponentPropsWithoutRef, ReactNode } from "react";

type ContainerProps = {
  className?: string;
  children: ReactNode;
} & Omit<ComponentPropsWithoutRef<"div">, "className" | "children">;

export default function Container({
  className = "",
  children,
  ...rest
}: ContainerProps) {
  return (
    <div
      className={`mx-auto w-full px-[var(--container-pad)] ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}
