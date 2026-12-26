import type { ReactNode } from "react";

/**
 * Clean page content wrapper so client-side route transitions always render immediately
 * at full opacity on mobile, laptop, and desktop browsers.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  return <div className="flex flex-1 flex-col">{children}</div>;
}
