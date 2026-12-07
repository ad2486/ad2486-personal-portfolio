import { ArrowUpRightIcon as ArrowUpRight } from "@phosphor-icons/react/ssr";
import type { ReactNode } from "react";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
  external?: boolean;
};

// Primary: solid ink with an offset shadow that the button "presses" into on hover.
export function Button({ href, children, variant = "primary", external }: Props) {
  const base =
    "inline-flex min-h-11 items-center gap-2 whitespace-nowrap px-5 font-mono text-sm transition-[transform,box-shadow,background-color,color] duration-300 ease-fluid";
  const styles =
    variant === "primary"
      ? "bg-ink text-bg shadow-[4px_4px_0_var(--color-text)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_var(--color-text)]"
      : "border-[1.5px] border-ink bg-bg text-ink hover:bg-surface-2";
  return (
    <a
      href={href}
      className={`${base} ${styles}`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
      {external && <ArrowUpRight size={14} weight="regular" aria-hidden />}
    </a>
  );
}
