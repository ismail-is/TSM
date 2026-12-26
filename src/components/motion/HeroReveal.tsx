import type { ReactNode } from "react";

/**
 * Immediate-visibility hero wrapper (zero opacity:0 variant gating)
 * so every page hero renders instantly across all devices and route transitions.
 */
export function HeroRevealGroup({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={className}>{children}</div>;
}

export function HeroRevealItem({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={className}>{children}</div>;
}
