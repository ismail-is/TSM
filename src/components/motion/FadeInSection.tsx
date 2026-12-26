import type { ReactNode } from "react";

interface FadeInSectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  delay?: number;
}

/**
 * Renders section content immediately visible (no opacity:0 whileInView gating)
 * so sections never disappear or stall on mobile, slow connections, or fast scrolling.
 */
export function FadeInSection({
  children,
  className = "",
  id,
}: FadeInSectionProps) {
  return (
    <div id={id} className={className}>
      {children}
    </div>
  );
}
