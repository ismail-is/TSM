import type { ReactNode } from "react";

/**
 * Immediate-visibility layout wrappers (zero opacity:0 whileInView gating)
 * so cards and headings are always visible across all viewports and browsers.
 */
export function StaggerContainer({
  children,
  className = "",
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
  as?: "div" | "ul" | "ol" | "dl";
}) {
  const Tag = as;
  return <Tag className={className}>{children}</Tag>;
}

export function StaggerItem({
  children,
  className = "",
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "li" | "article";
  y?: number;
}) {
  const Tag = as;
  return <Tag className={className}>{children}</Tag>;
}

export function HeadingReveal({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={className}>{children}</div>;
}
