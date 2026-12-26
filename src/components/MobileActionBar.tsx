"use client";

import { m, useReducedMotion } from "motion/react";
import { Phone } from "lucide-react";
import { BUSINESS, buildWhatsAppUrl } from "@/data/business";
import { trackEvent } from "@/lib/analytics";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export function MobileActionBar() {
  const prefersReduced = useReducedMotion();

  return (
    <div
      role="region"
      aria-label="Quick call and WhatsApp bar"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-50 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-2 md:hidden"
    >
      <div className="pointer-events-auto mx-auto grid max-w-[460px] grid-cols-2 gap-2 rounded-2xl border border-border-subtle bg-white p-1.5 shadow-[var(--shadow-dock)]">
        <m.a
          href={BUSINESS.telHref}
          whileTap={prefersReduced ? undefined : { scale: 0.97 }}
          transition={{ duration: 0.15 }}
          onClick={() =>
            trackEvent("call_click", {
              location: "mobile_sticky_bar",
              label: BUSINESS.phoneDisplay,
            })
          }
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-red-cta px-4 text-sm font-semibold text-white transition-colors hover:bg-brand-red focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-950"
        >
          <Phone
            strokeWidth={1.75}
            className="h-4 w-4 shrink-0"
            aria-hidden="true"
          />
          <span>Call Now</span>
        </m.a>

        <m.a
          href={buildWhatsAppUrl(
            "Hi TSM Travels, I would like to book a cab in Mangalore."
          )}
          target="_blank"
          rel="noopener noreferrer"
          whileTap={prefersReduced ? undefined : { scale: 0.97 }}
          transition={{ duration: 0.15 }}
          onClick={() =>
            trackEvent("whatsapp_click", {
              location: "mobile_sticky_bar",
              label: "WhatsApp",
            })
          }
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-whatsapp px-4 text-sm font-semibold text-white transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-950"
        >
          <WhatsAppIcon className="h-[18px] w-[18px] shrink-0" />
          <span>WhatsApp</span>
        </m.a>
      </div>
    </div>
  );
}
