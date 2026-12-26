"use client";

import { m, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { trackEvent, type AnalyticsEventName } from "@/lib/analytics";

interface TrackedActionLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
  eventName?: AnalyticsEventName;
  eventLocation?: string;
  eventLabel?: string;
  external?: boolean;
  ariaLabel?: string;
}

export function TrackedActionLink({
  href,
  children,
  className = "",
  eventName,
  eventLocation,
  eventLabel,
  external = false,
  ariaLabel,
}: TrackedActionLinkProps) {
  const prefersReduced = useReducedMotion();

  return (
    <m.a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      aria-label={ariaLabel}
      whileTap={prefersReduced ? undefined : { scale: 0.98 }}
      transition={{ duration: 0.15 }}
      onClick={() => {
        if (eventName) {
          trackEvent(eventName, {
            location: eventLocation,
            label: eventLabel,
          });
        }
      }}
      className={className}
    >
      {children}
    </m.a>
  );
}
