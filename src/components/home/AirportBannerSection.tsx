"use client";

import { useId, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, m } from "motion/react";
import { ChevronLeft, ChevronRight, Phone } from "lucide-react";
import { BUSINESS, buildWhatsAppUrl } from "@/data/business";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { trackEvent } from "@/lib/analytics";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

const EASE = [0.16, 1, 0.3, 1] as const;

interface DispatchMode {
  id: string;
  label: string;
  imageSrc: string;
  imageAlt: string;
  photoPosition: string;
  photoCaption: string;
  coverage: string;
  fareRule: string;
  whatsappText: string;
}

const DISPATCH_MODES: DispatchMode[] = [
  {
    id: "airport",
    label: "Airport (IXE)",
    imageSrc: "/images/cars/13.jpeg",
    imageAlt:
      "Two white TSM Travels KA-19 sedans parked under evening lights ready for Mangalore Airport IXE pickups",
    photoPosition: "object-[center_64%]",
    photoCaption: "KA-19 sedans ready for late-night and early-morning Bajpe (IXE) runs",
    coverage: "Bajpe terminal arrivals & departures, day and night",
    fareRule: "Vehicle, parking & waiting terms confirmed before dispatch",
    whatsappText:
      "Hi TSM Travels, I need a Mangalore Airport (IXE) pickup or drop. Please share the fare.",
  },
  {
    id: "fleet",
    label: "Coastal Fleet",
    imageSrc: "/images/cars/5.jpeg",
    imageAlt:
      "Lineup of five TSM Travels KA-19 cabs parked along the Mangalore Arabian Sea coastline",
    photoPosition: "object-center",
    photoCaption: "TSM Travels KA-19 cabs along the Mangalore coast",
    coverage: "City pickups, Manipal, Udupi, Bekal & outstation drops",
    fareRule: "One-way or return fare told clearly on call or WhatsApp",
    whatsappText:
      "Hi TSM Travels, I want to book a cab in Mangalore. Please share the fare.",
  },
  {
    id: "temples",
    label: "Temple Circuits",
    imageSrc: "/images/cars/22.jpeg",
    imageAlt:
      "TSM Travels KA 19 AE 9763 silver Ertiga parked outside an ornate Karnataka temple portico",
    photoPosition: "object-center",
    photoCaption: "KA 19 AE 9763 Ertiga ready for coastal Karnataka temple circuits",
    coverage: "Dharmasthala, Kukke, Udupi, Kollur & Sringeri trips",
    fareRule: "Same-day darshan or multi-day tour terms shared upfront",
    whatsappText:
      "Hi TSM Travels, I want to plan a temple circuit cab from Mangalore. Please share the fare.",
  },
];

const DESK_FACTS = [
  { value: "24/7", label: "Day & night dispatch" },
  { value: "4 to 49", label: "Sedan to full bus" },
  { value: "IXE", label: "Bajpe airport pickups" },
  { value: "Hampankatta", label: "Direct local office" },
];

export function AirportBannerSection() {
  const reducedMotion = useReducedMotion();
  const modeBarId = useId();
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const touchStartX = useRef<number | null>(null);

  const activeMode = DISPATCH_MODES[activeIndex];

  function selectMode(index: number) {
    const next = (index + DISPATCH_MODES.length) % DISPATCH_MODES.length;
    if (next === activeIndex) return;
    setDirection(next > activeIndex ? 1 : -1);
    setActiveIndex(next);
  }

  function handleTouchStart(event: React.TouchEvent<HTMLDivElement>) {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  }

  function handleTouchEnd(event: React.TouchEvent<HTMLDivElement>) {
    if (touchStartX.current === null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
    const dx = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) >= 40) {
      selectMode(activeIndex + (dx < 0 ? 1 : -1));
    }
  }

  return (
    <section
      aria-labelledby="airport-banner-heading"
      className="bg-white py-6 sm:py-10"
    >
      <div className="w-full px-4 sm:px-8 lg:px-14 xl:px-20 2xl:px-28">
        <div className="overflow-hidden rounded-[26px] bg-navy-950 text-white shadow-[0_24px_60px_rgba(1,11,47,0.2)] sm:rounded-[30px]">
          {/* Top Accent Rule */}
          <div
            aria-hidden="true"
            className="h-[3px] w-full bg-gradient-to-r from-red-cta via-red-cta/70 to-navy-800"
          />

          <div className="p-5 sm:p-8 lg:p-11 xl:p-12">
            <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10 xl:gap-12">
              {/* Left Column (6 cols): Editorial Headline + Dispatch Mode Switcher + Clear Fare Ledger */}
              <div className="min-w-0 lg:col-span-6">
                <h2
                  id="airport-banner-heading"
                  className="font-heading text-[28px] font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-[36px] xl:text-[40px]"
                >
                  Book your Mangalore cab with clear fare confirmation
                </h2>

                <p className="mt-3 max-w-[50ch] font-[family-name:var(--font-ibm-plex-sans)] text-sm leading-relaxed text-white/80 sm:text-[15.5px]">
                  Flight-timed pickups at Mangalore International Airport (IXE),
                  railway station drops and multi-day coastal tours dispatched
                  straight from our Hampankatta desk.
                </p>

                {/* Crisp Architectural Mode Tabs */}
                <div
                  role="tablist"
                  aria-label="Preview TSM Travels dispatch services"
                  className="mt-6 flex flex-wrap items-center gap-1.5 border-b border-white/14 pb-3"
                >
                  {DISPATCH_MODES.map((mode, idx) => {
                    const selected = idx === activeIndex;
                    return (
                      <button
                        key={mode.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => selectMode(idx)}
                        className={`relative inline-flex min-h-[38px] cursor-pointer items-center rounded-lg px-3.5 text-xs font-semibold transition-colors sm:text-[13px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                          selected
                            ? "text-white"
                            : "text-white/68 hover:bg-white/[0.06] hover:text-white"
                        }`}
                      >
                        {selected ? (
                          <m.span
                            layoutId={
                              reducedMotion ? undefined : `mode-${modeBarId}`
                            }
                            transition={{
                              type: "spring",
                              stiffness: 380,
                              damping: 32,
                            }}
                            aria-hidden="true"
                            className="absolute inset-0 rounded-lg bg-white/14 ring-1 ring-white/20"
                          />
                        ) : null}
                        <span className="relative z-10">{mode.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Live Dispatch Ledger (Clean Hairline Rows, Zero Template Clutter) */}
                <div className="mt-4 min-h-[108px]">
                  <AnimatePresence mode="wait" initial={false}>
                    <m.dl
                      key={activeMode.id}
                      initial={
                        reducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      exit={
                        reducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }
                      }
                      transition={{
                        duration: reducedMotion ? 0.14 : 0.24,
                        ease: EASE,
                      }}
                      className="divide-y divide-white/10 text-sm"
                    >
                      <div className="grid grid-cols-1 gap-0.5 py-2.5 sm:grid-cols-[130px_1fr] sm:gap-3">
                        <dt className="font-[family-name:var(--font-ibm-plex-sans)] text-xs font-medium text-white/60">
                          Coverage
                        </dt>
                        <dd className="font-[family-name:var(--font-ibm-plex-sans)] text-[13.5px] font-medium text-white/95">
                          {activeMode.coverage}
                        </dd>
                      </div>
                      <div className="grid grid-cols-1 gap-0.5 py-2.5 sm:grid-cols-[130px_1fr] sm:gap-3">
                        <dt className="font-[family-name:var(--font-ibm-plex-sans)] text-xs font-medium text-white/60">
                          Fare confirmation
                        </dt>
                        <dd className="font-[family-name:var(--font-ibm-plex-sans)] text-[13.5px] font-medium text-white/95">
                          {activeMode.fareRule}
                        </dd>
                      </div>
                    </m.dl>
                  </AnimatePresence>
                </div>

                {/* Action Buttons */}
                <div className="mt-5 grid grid-cols-1 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
                  <m.a
                    href={BUSINESS.telHref}
                    whileTap={reducedMotion ? undefined : { scale: 0.98 }}
                    transition={{ duration: 0.14 }}
                    onClick={() =>
                      trackEvent("call_click", {
                        location: "airport_dispatch_banner",
                        label: BUSINESS.phoneDisplay,
                      })
                    }
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-white px-5 text-sm font-semibold text-navy-950 transition-colors hover:bg-mist focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-[15px]"
                  >
                    <Phone
                      strokeWidth={2}
                      className="h-4 w-4 text-red-cta"
                      aria-hidden="true"
                    />
                    <span className="tabular-nums">
                      Call {BUSINESS.phoneDisplay}
                    </span>
                  </m.a>

                  <m.a
                    href={buildWhatsAppUrl(activeMode.whatsappText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileTap={reducedMotion ? undefined : { scale: 0.98 }}
                    transition={{ duration: 0.14 }}
                    onClick={() =>
                      trackEvent("whatsapp_click", {
                        location: "airport_dispatch_banner",
                        label: activeMode.label,
                      })
                    }
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-whatsapp px-5 text-sm font-semibold text-white transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-[15px]"
                  >
                    <WhatsAppIcon className="h-4 w-4 shrink-0" />
                    <span>Ask fare on WhatsApp</span>
                  </m.a>

                  <Link
                    href="/airport-taxi-mangalore"
                    className="inline-flex min-h-[44px] items-center justify-center px-1 text-sm font-medium text-white/80 underline decoration-white/35 underline-offset-4 transition-colors hover:text-white hover:decoration-white sm:justify-start"
                  >
                    Airport taxi details
                  </Link>
                </div>
              </div>

              {/* Right Column (6 cols): Real KA-19 Fleet Photograph Frame (Swipeable on Mobile) */}
              <div className="min-w-0 lg:col-span-6">
                <div
                  onTouchStart={handleTouchStart}
                  onTouchEnd={handleTouchEnd}
                  role="region"
                  aria-label="Real TSM Travels KA-19 fleet photographs"
                  className="overflow-hidden rounded-[22px] border border-white/15 bg-[#000720]"
                >
                  <div className="relative aspect-[16/11] w-full overflow-hidden sm:aspect-[4/3]">
                    <AnimatePresence mode="wait" initial={false}>
                      <m.div
                        key={activeMode.id}
                        initial={
                          reducedMotion
                            ? { opacity: 0 }
                            : {
                                opacity: 0,
                                x: direction > 0 ? 18 : -18,
                              }
                        }
                        animate={{ opacity: 1, x: 0 }}
                        exit={
                          reducedMotion
                            ? { opacity: 0 }
                            : {
                                opacity: 0,
                                x: direction > 0 ? -14 : 14,
                              }
                        }
                        transition={{
                          duration: reducedMotion ? 0.14 : 0.34,
                          ease: EASE,
                        }}
                        className="absolute inset-0"
                      >
                        <Image
                          src={activeMode.imageSrc}
                          alt={activeMode.imageAlt}
                          fill
                          sizes="(max-width: 1024px) 92vw, 620px"
                          className={`object-cover ${activeMode.photoPosition}`}
                        />
                      </m.div>
                    </AnimatePresence>
                  </div>

                  {/* Clean Flush Editorial Caption & Stepper Bar (No Floating Stickers) */}
                  <div className="flex items-center justify-between gap-3 border-t border-white/12 bg-navy-950/95 px-4 py-3">
                    <p className="min-w-0 truncate font-[family-name:var(--font-ibm-plex-sans)] text-xs text-white/82">
                      {activeMode.photoCaption}
                    </p>

                    <div className="flex shrink-0 items-center gap-1.5">
                      <span className="mr-1 font-[family-name:var(--font-ibm-plex-sans)] text-[11px] font-medium tabular-nums text-white/55">
                        {activeIndex + 1}/{DISPATCH_MODES.length}
                      </span>
                      <button
                        type="button"
                        onClick={() => selectMode(activeIndex - 1)}
                        aria-label="Previous fleet photo"
                        className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-white/[0.06] text-white/90 transition-colors hover:bg-white/16 focus-visible:outline-2 focus-visible:outline-white"
                      >
                        <ChevronLeft strokeWidth={2} className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => selectMode(activeIndex + 1)}
                        aria-label="Next fleet photo"
                        className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-white/[0.06] text-white/90 transition-colors hover:bg-white/16 focus-visible:outline-2 focus-visible:outline-white"
                      >
                        <ChevronRight strokeWidth={2} className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Integrated Typographic Fact Rail (Zero Generic Overlapping Icon Cards) */}
            <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-white/12 pt-6 sm:mt-10 sm:grid-cols-4 sm:gap-y-0">
              {DESK_FACTS.map((fact) => (
                <div
                  key={fact.label}
                  className="border-l-2 border-red-cta/75 pl-3.5"
                >
                  <dd className="font-heading text-xl font-bold leading-none tabular-nums text-white sm:text-2xl">
                    {fact.value}
                  </dd>
                  <dt className="mt-1.5 font-[family-name:var(--font-ibm-plex-sans)] text-xs text-white/70">
                    {fact.label}
                  </dt>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
