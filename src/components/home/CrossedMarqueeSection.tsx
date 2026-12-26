"use client";

import Image from "next/image";
import { m, useReducedMotion } from "motion/react";

const NAVY_RIBBON_ITEMS = [
  "24/7 Mangalore Bookings",
  "Mangalore Airport (IXE) Pickup & Drop",
  "Fare Confirmed Before Trip",
  "Experienced Local Drivers",
  "Hampankatta Travel Desk",
];

const RED_RIBBON_ITEMS = [
  "Local & Outstation Cabs",
  "Innova Crysta & Ertiga",
  "12-Seat Tempo Traveller",
  "22, 25, 33 & 49-Seat Buses",
  "Udupi, Coorg & Temple Circuits",
];

function RibbonItems({
  items,
  separatorClass,
  hidden = false,
}: {
  items: string[];
  separatorClass: string;
  hidden?: boolean;
}) {
  return (
    <div
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center"
    >
      {items.map((label) => (
        <div key={label} className="flex shrink-0 items-center">
          <span className="whitespace-nowrap px-5 font-heading text-xs font-bold tracking-[0.06em] uppercase sm:px-7 sm:text-sm">
            {label}
          </span>
          <span
            aria-hidden="true"
            className={`h-2 w-2 shrink-0 rotate-45 ${separatorClass}`}
          />
        </div>
      ))}
    </div>
  );
}

export function CrossedMarqueeSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      aria-label="TSM Travels highlights"
      className="tsm-ribbon-group relative overflow-x-clip bg-gradient-to-b from-mist via-white to-white py-12 sm:py-16"
    >
      <div className="relative mx-auto flex min-h-[124px] w-full items-center justify-center sm:min-h-[148px]">
        {/* Back Ribbon — Navy 950 tilted slightly downward right, scrolling left */}
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 z-0 w-[116%] -translate-x-1/2 -translate-y-1/2 rotate-[2.6deg] bg-navy-950 py-1 text-white shadow-[0_6px_18px_oklch(0_0_0/0.16)] sm:rotate-[2.1deg]"
        >
          <div className="overflow-hidden border-y border-white/25 py-2 sm:py-2.5">
            <div className="tsm-ribbon-track-left">
              <RibbonItems
                items={NAVY_RIBBON_ITEMS}
                separatorClass="bg-brand-red"
              />
              <RibbonItems
                items={NAVY_RIBBON_ITEMS}
                separatorClass="bg-brand-red"
                hidden
              />
            </div>
          </div>
        </div>

        {/* Front Ribbon — Brand Red CTA tilted slightly upward right, scrolling right */}
        <div className="relative z-10 w-[116%] -rotate-[2.6deg] bg-red-cta py-1 text-white shadow-[0_10px_28px_oklch(0_0_0/0.2)] sm:-rotate-[2.1deg]">
          <div className="overflow-hidden border-y border-white/35 py-2 sm:py-2.5">
            <div className="tsm-ribbon-track-right">
              <RibbonItems
                items={RED_RIBBON_ITEMS}
                separatorClass="bg-white"
              />
              <RibbonItems
                items={RED_RIBBON_ITEMS}
                separatorClass="bg-white"
                hidden
              />
            </div>
          </div>
        </div>

        {/* Center Intersection Emblem — Uploaded circular taxi-route badge */}
        <m.div
          data-motion-reveal
          initial={prefersReduced ? false : { opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
          className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white p-1.5 shadow-[var(--shadow-elevated)] ring-1 ring-[oklch(0_0_0/0.1)]"
        >
          <Image
            src="/images/tsm-taxi-route-badge.png"
            alt="TSM Travels Mangalore taxi and outstation routes emblem"
            width={212}
            height={212}
            className="h-[74px] w-[74px] rounded-full object-contain sm:h-[94px] sm:w-[94px]"
          />
        </m.div>
      </div>
    </section>
  );
}
