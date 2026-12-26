"use client";

import { useState } from "react";
import Link from "next/link";
import { Pause, Play } from "lucide-react";
import { BUSINESS } from "@/data/business";

interface MarqueeItem {
  id: string;
  label: string;
  detail: string;
  href: string;
}

const MARQUEE_ITEMS: MarqueeItem[] = [
  {
    id: "ixe",
    label: "Mangalore Airport (IXE)",
    detail: "24/7 pickup & drop",
    href: "/airport-taxi-mangalore",
  },
  {
    id: "udupi",
    label: "Udupi & Manipal",
    detail: "One-way & return (~60 km)",
    href: "/mangalore-to-udupi-taxi",
  },
  {
    id: "coorg",
    label: "Coorg (Madikeri)",
    detail: "Innova & TT tours (~135 km)",
    href: "/mangalore-to-coorg-taxi",
  },
  {
    id: "temples",
    label: "Dharmasthala & Kukke",
    detail: "Same-day darshan cabs",
    href: "/mangalore-to-dharmasthala-taxi",
  },
  {
    id: "fleet",
    label: "4 to 49 Seat Fleet",
    detail: "Sedan, Ertiga, Innova, TT & Buses",
    href: "/fleet",
  },
  {
    id: "desk",
    label: "Hampankatta Desk",
    detail: "Open 24/7 in central Mangalore",
    href: "/contact",
  },
];

function MarqueeStrip({ hidden = false }: { hidden?: boolean }) {
  return (
    <div
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center"
    >
      {MARQUEE_ITEMS.map((item) => (
        <span key={item.id} className="inline-flex shrink-0 items-center">
          <Link
            href={item.href}
            tabIndex={hidden ? -1 : undefined}
            className="inline-flex min-h-[36px] shrink-0 items-center gap-2 whitespace-nowrap px-4 text-[12px] leading-none text-white/90 transition-colors hover:text-white focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white sm:px-5 sm:text-[13px]"
          >
            <span className="font-semibold tracking-[0.01em] text-white">
              {item.label}
            </span>
            <span className="text-white/65">{item.detail}</span>
          </Link>
          <span
            aria-hidden="true"
            className="inline-block h-1 w-1 shrink-0 rounded-full bg-brand-red"
          />
        </span>
      ))}
    </div>
  );
}

export function TopDispatchBar() {
  const [paused, setPaused] = useState(false);

  return (
    <div
      aria-label="Mangalore routes and 24/7 dispatch highlights"
      className="relative w-full border-b border-white/10 bg-[#00061B] text-white"
    >
      <div className="flex h-[38px] w-full items-center sm:h-[40px]">
        {/* Continuous smooth horizontal marquee on mobile, tablet & desktop */}
        <div className="tsm-marquee-group no-scrollbar relative min-w-0 flex-1 overflow-hidden motion-reduce:overflow-x-auto [mask-image:linear-gradient(to_right,transparent,black_24px,black_calc(100%-24px),transparent)] sm:[mask-image:linear-gradient(to_right,transparent,black_48px,black_calc(100%-48px),transparent)]">
          <div
            className={`tsm-marquee-track ${
              paused ? "tsm-marquee-paused" : ""
            }`}
          >
            <MarqueeStrip />
            <MarqueeStrip hidden />
          </div>
        </div>

        {/* Quiet right utility controls separated by a single hairline */}
        <div className="flex h-full shrink-0 items-center border-l border-white/12 bg-[#00061B]">
          <a
            href={BUSINESS.telHref}
            className="hidden h-full items-center whitespace-nowrap px-4 text-[12px] font-semibold tabular-nums tracking-[0.01em] text-white/90 transition-colors hover:text-white focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white md:inline-flex"
          >
            {BUSINESS.phoneDisplay}
          </a>

          <button
            type="button"
            onClick={() => setPaused((prev) => !prev)}
            aria-pressed={paused}
            aria-label={paused ? "Resume marquee" : "Pause marquee"}
            title={paused ? "Resume" : "Pause"}
            className="inline-flex h-full w-10 cursor-pointer items-center justify-center text-white/75 transition-colors hover:text-white focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white md:w-9 md:border-l md:border-white/10"
          >
            {paused ? (
              <Play
                strokeWidth={2}
                className="h-3.5 w-3.5 translate-x-[0.5px]"
                aria-hidden="true"
              />
            ) : (
              <Pause
                strokeWidth={2}
                className="h-3.5 w-3.5"
                aria-hidden="true"
              />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
