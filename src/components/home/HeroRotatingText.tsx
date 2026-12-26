"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

interface HeroPhrase {
  id: string;
  text: string;
  href: string;
}

const HERO_PHRASES: HeroPhrase[] = [
  {
    id: "ixe",
    text: "Mangalore Airport (IXE)",
    href: "/airport-taxi-mangalore",
  },
  {
    id: "outstation",
    text: "Outstation Highway Trips",
    href: "/outstation-taxi-mangalore",
  },
  {
    id: "coorg",
    text: "Coorg & Bekal Tours",
    href: "/mangalore-to-coorg-taxi",
  },
  {
    id: "temples",
    text: "Dharmasthala & Kukke",
    href: "/mangalore-to-dharmasthala-taxi",
  },
  {
    id: "fleet",
    text: "Innova, Tempo & Bus Hire",
    href: "/fleet",
  },
];

const EASE = [0.16, 1, 0.3, 1] as const;

export function HeroRotatingText() {
  const prefersReduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (prefersReduced || paused) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % HERO_PHRASES.length);
    }, 2700);
    return () => window.clearInterval(timer);
  }, [prefersReduced, paused]);

  const current = HERO_PHRASES[index];

  return (
    <div
      className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1.5"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <span className="font-heading text-base font-semibold text-navy-950/80 sm:text-xl lg:text-[22px]">
        Ready 24/7 for
      </span>

      {/* Fixed-height clip-masked kinetic word slot (zero CLS) */}
      <div className="relative inline-flex h-[34px] items-center overflow-hidden sm:h-[40px] lg:h-[44px]">
        <AnimatePresence mode="wait" initial={false}>
          <m.div
            key={current.id}
            initial={prefersReduced ? false : { y: "90%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { y: "-90%", opacity: 0 }}
            transition={{ duration: 0.34, ease: EASE }}
            className="relative inline-flex items-center"
          >
            <Link
              href={current.href}
              className="group relative inline-flex items-center gap-1 pb-1 font-heading text-[20px] font-bold leading-none tracking-[-0.015em] text-red-cta transition-colors hover:text-navy-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-cta sm:text-[26px] lg:text-[28px]"
            >
              <span>{current.text}</span>
              <ArrowUpRight
                strokeWidth={2.2}
                className="h-4 w-4 shrink-0 text-red-cta/75 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-navy-800 sm:h-5 sm:w-5"
                aria-hidden="true"
              />
              {/* Animated brand-red underline sweep synced with phrase entry */}
              <m.span
                aria-hidden="true"
                initial={prefersReduced ? false : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.42, delay: 0.08, ease: EASE }}
                className="absolute bottom-0 left-0 right-0 h-[2.5px] origin-left rounded-full bg-brand-red/85"
              />
            </Link>
          </m.div>
        </AnimatePresence>
      </div>

      {/* Screen-reader static summary (avoids live-region chatter) */}
      <span className="sr-only">
        Mangalore Airport (IXE), Outstation Highway Trips, Coorg and Bekal
        Tours, Dharmasthala and Kukke, Innova, Tempo Traveller and Bus Hire.
      </span>
    </div>
  );
}
