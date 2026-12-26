"use client";

import { useEffect, useState } from "react";
import { m, useReducedMotion, useScroll, useSpring } from "motion/react";
import { ArrowUp, Phone } from "lucide-react";
import { BUSINESS, buildWhatsAppUrl } from "@/data/business";
import { trackEvent } from "@/lib/analytics";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export function FloatingActionDock() {
  const prefersReduced = useReducedMotion();
  const [showTop, setShowTop] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 320);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? "auto" : "smooth",
    });
  }

  const quickWaUrl = buildWhatsAppUrl(
    "Hi TSM Travels, I need a cab in Mangalore. Please share the fare."
  );

  return (
    <div
      aria-label="Quick contact and page navigation"
      className="pointer-events-none fixed bottom-[86px] right-3.5 z-40 flex flex-col items-end gap-2.5 md:bottom-6 md:right-5"
    >
      {/* Scroll-to-Top button with live circular brand-red reading progress ring (pure CSS toggle) */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll back to top"
        aria-hidden={!showTop}
        tabIndex={showTop ? 0 : -1}
        title="Back to top"
        className={`group relative inline-flex h-11 w-11 cursor-pointer touch-manipulation items-center justify-center rounded-full bg-navy-950 text-white shadow-[var(--shadow-dock)] transition-all duration-200 active:scale-95 [@media(hover:hover)]:hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-cta md:h-12 md:w-12 ${
          showTop
            ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
            : "pointer-events-none translate-y-2 scale-90 opacity-0"
        }`}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-[calc(100%+10px)] hidden whitespace-nowrap rounded-full bg-navy-950 px-3 py-1.5 text-xs font-semibold text-white opacity-0 shadow-md transition-all duration-150 translate-x-1 [@media(hover:hover)]:group-hover:translate-x-0 [@media(hover:hover)]:group-hover:opacity-100 md:block"
        >
          Back to top
        </span>
        <svg
          viewBox="0 0 44 44"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
        >
          <circle
            cx="22"
            cy="22"
            r="19.5"
            fill="none"
            stroke="rgba(255,255,255,0.16)"
            strokeWidth="2.5"
          />
          <m.circle
            cx="22"
            cy="22"
            r="19.5"
            fill="none"
            stroke="#F80203"
            strokeWidth="2.5"
            strokeLinecap="round"
            style={{ pathLength: prefersReduced ? scrollYProgress : smoothProgress }}
          />
        </svg>
        <ArrowUp
          strokeWidth={2.2}
          className="pointer-events-none relative z-10 h-4 w-4 transition-transform duration-150 [@media(hover:hover)]:group-hover:-translate-y-0.5 md:h-[18px] md:w-[18px]"
          aria-hidden="true"
        />
      </button>

      {/* Desktop & Tablet only (md+): Floating vertical WhatsApp + Call icon dock (always immediately visible) */}
      <div className="pointer-events-auto hidden flex-col items-center gap-2 rounded-full border border-border-subtle bg-white p-1.5 shadow-[var(--shadow-dock)] md:flex">
        <a
          href={quickWaUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Message TSM Travels on WhatsApp"
          title={`WhatsApp ${BUSINESS.phoneDisplay}`}
          onClick={() =>
            trackEvent("whatsapp_click", {
              location: "floating_dock",
              label: "Floating WhatsApp",
            })
          }
          className="group relative inline-flex h-12 w-12 touch-manipulation items-center justify-center rounded-full bg-whatsapp text-white shadow-[0_6px_16px_rgba(15,122,66,0.34)] transition-[transform,opacity] duration-150 hover:opacity-95 active:scale-95 [@media(hover:hover)]:hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-950"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-[calc(100%+12px)] whitespace-nowrap rounded-full bg-navy-950 px-3 py-1.5 text-xs font-semibold text-white opacity-0 shadow-md transition-all duration-150 translate-x-1 [@media(hover:hover)]:group-hover:translate-x-0 [@media(hover:hover)]:group-hover:opacity-100"
          >
            WhatsApp fare
          </span>
          <WhatsAppIcon className="h-[22px] w-[22px] shrink-0" />
        </a>

        <a
          href={BUSINESS.telHref}
          aria-label={`Call TSM Travels at ${BUSINESS.phoneDisplay}`}
          title={`Call ${BUSINESS.phoneDisplay}`}
          onClick={() =>
            trackEvent("call_click", {
              location: "floating_dock",
              label: BUSINESS.phoneDisplay,
            })
          }
          className="group relative inline-flex h-12 w-12 touch-manipulation items-center justify-center rounded-full bg-red-cta text-white shadow-[0_6px_16px_rgba(214,13,18,0.36)] transition-[transform,background-color] duration-150 hover:bg-brand-red active:scale-95 [@media(hover:hover)]:hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-950"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-[calc(100%+12px)] whitespace-nowrap rounded-full bg-navy-950 px-3 py-1.5 text-xs font-semibold tabular-nums text-white opacity-0 shadow-md transition-all duration-150 translate-x-1 [@media(hover:hover)]:group-hover:translate-x-0 [@media(hover:hover)]:group-hover:opacity-100"
          >
            Call {BUSINESS.phoneDisplay}
          </span>
          <Phone
            strokeWidth={2}
            className="h-5 w-5 shrink-0"
            aria-hidden="true"
          />
        </a>
      </div>
    </div>
  );
}
