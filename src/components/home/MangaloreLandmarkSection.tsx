"use client";

import { useId, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, m } from "motion/react";
import {
  ArrowRight,
  Building2,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  ShieldCheck,
} from "lucide-react";
import { BUSINESS, buildWhatsAppUrl } from "@/data/business";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { trackEvent } from "@/lib/analytics";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

const EASE = [0.16, 1, 0.3, 1] as const;

interface LandmarkScene {
  id: string;
  tabLabel: string;
  title: string;
  caption: string;
  imageSrc: string;
  imageAlt: string;
  objectPosition?: string;
}

const LANDMARK_SCENES: LandmarkScene[] = [
  {
    id: "coastal-roads",
    tabLabel: "Coastal Roads",
    title: "Coastal & Ghat Highways",
    caption: "Direct highway drives across NH 66, Sampaje and Charmadi Ghats.",
    imageSrc: "/images/destinations/mangalore-coastal-drive.jpg",
    imageAlt:
      "Golden-hour curving coastal highway lined with coconut palms along the Arabian Sea in coastal Karnataka",
    objectPosition: "object-center",
  },
  {
    id: "ka19-fleet",
    tabLabel: "KA-19 Fleet",
    title: "KA-19 Innova Crysta Fleet",
    caption: "Clean, driver-led vehicles ready for airport and outstation runs.",
    imageSrc: "/images/cars/15.jpeg",
    imageAlt: "TSM Travels KA 19 AG 1899 Toyota Innova Crysta in Mangalore",
    objectPosition: "object-center",
  },
  {
    id: "mangalore-heritage",
    tabLabel: "City Temples",
    title: "Mangalore Temple Circuits",
    caption: "Local darshan rides covering Kudroli, Kadri and coastal shrines.",
    imageSrc: "/images/destinations/mangalore-city-card.jpg",
    imageAlt:
      "Illuminated golden Dravidian temple gopuram framed by coconut palms in Mangalore at twilight",
    objectPosition: "object-[center_30%]",
  },
];

const SERVICE_CHECKPOINTS = [
  "Direct local drivers for Surathkal, Manipal, Udupi & Coorg",
  "4-seat Sedan, Ertiga, Innova Crysta, 12-seat TT & Buses",
  `Call or WhatsApp directly on ${BUSINESS.phoneDisplay}`,
];

export function MangaloreLandmarkSection() {
  const reducedMotion = useReducedMotion();
  const tabAccentId = useId();
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const touchStartX = useRef<number | null>(null);

  const activeScene = LANDMARK_SCENES[activeIndex];

  function selectScene(nextIndex: number) {
    const normalized =
      (nextIndex + LANDMARK_SCENES.length) % LANDMARK_SCENES.length;
    if (normalized === activeIndex) return;
    setDirection(normalized > activeIndex ? 1 : -1);
    setActiveIndex(normalized);
  }

  function stepScene(delta: 1 | -1) {
    setDirection(delta);
    setActiveIndex(
      (prev) => (prev + delta + LANDMARK_SCENES.length) % LANDMARK_SCENES.length
    );
  }

  function handleTouchStart(event: React.TouchEvent<HTMLDivElement>) {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  }

  function handleTouchEnd(event: React.TouchEvent<HTMLDivElement>) {
    if (touchStartX.current === null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
    const dx = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) >= 36) {
      stepScene(dx < 0 ? 1 : -1);
    }
  }

  const deskWaHref = buildWhatsAppUrl(
    "Hi TSM Travels Hampankatta desk, I would like to enquire about a cab in Mangalore."
  );

  return (
    <section
      id="local-team"
      aria-labelledby="mangalore-landmark-heading"
      className="relative scroll-mt-20 overflow-hidden bg-white py-14 sm:py-20"
    >
      <div className="w-full px-5 sm:px-8 lg:px-14 xl:px-20 2xl:px-28">
        <div className="grid items-center gap-9 lg:grid-cols-12 lg:gap-12 xl:gap-14">
          {/* Left Column (6 cols): Modern Interactive 3-Scene Editorial Gallery */}
          <div className="lg:col-span-6">
            <div className="mx-auto w-full max-w-[640px] lg:mx-0">
              {/* Primary Swipeable Editorial Stage */}
              <div
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
                role="region"
                aria-label="TSM Travels Mangalore photo gallery"
                className="relative aspect-[4/3] w-full overflow-hidden rounded-[24px] bg-navy-950 shadow-[0_24px_54px_rgba(1,11,47,0.18)] ring-1 ring-navy-950/10 sm:rounded-[28px]"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <m.div
                    key={activeScene.id}
                    initial={
                      reducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, x: direction > 0 ? 22 : -22, scale: 1.03 }
                    }
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={
                      reducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, x: direction > 0 ? -18 : 18 }
                    }
                    transition={{
                      duration: reducedMotion ? 0.15 : 0.42,
                      ease: EASE,
                    }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={activeScene.imageSrc}
                      alt={activeScene.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 94vw, 620px"
                      className={`object-cover ${
                        activeScene.objectPosition ?? "object-center"
                      }`}
                    />
                  </m.div>
                </AnimatePresence>

                {/* Deep navy bottom scrim for clean white caption legibility */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(1,11,47,0.34)_0%,rgba(1,11,47,0.05)_42%,rgba(1,11,47,0.88)_100%)]"
                />

                {/* Top bar: Live 24/7 Mangalore Desk pill + Mobile Prev/Next arrows */}
                <div className="absolute inset-x-3.5 top-3.5 z-10 flex items-center justify-between gap-2 sm:inset-x-4 sm:top-4">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/22 bg-navy-950/80 px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm backdrop-blur-md">
                    <span className="relative flex h-2 w-2" aria-hidden="true">
                      {!reducedMotion ? (
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-red opacity-75" />
                      ) : null}
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-red" />
                    </span>
                    <span>24/7 Mangalore Desk</span>
                  </span>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => stepScene(-1)}
                      aria-label="Previous photo"
                      className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/22 bg-navy-950/75 text-white backdrop-blur-md transition-colors hover:bg-navy-800 active:scale-95 focus-visible:outline-2 focus-visible:outline-white"
                    >
                      <ChevronLeft strokeWidth={2} className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => stepScene(1)}
                      aria-label="Next photo"
                      className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/22 bg-navy-950/75 text-white backdrop-blur-md transition-colors hover:bg-navy-800 active:scale-95 focus-visible:outline-2 focus-visible:outline-white"
                    >
                      <ChevronRight strokeWidth={2} className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* Bottom animated caption bar */}
                <div className="absolute inset-x-0 bottom-0 z-10 p-4 sm:p-5">
                  <AnimatePresence mode="wait" initial={false}>
                    <m.div
                      key={activeScene.id}
                      initial={
                        reducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      exit={
                        reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }
                      }
                      transition={{
                        duration: reducedMotion ? 0.12 : 0.28,
                        ease: EASE,
                      }}
                    >
                      <p className="font-heading text-lg font-bold leading-snug text-white sm:text-xl">
                        {activeScene.title}
                      </p>
                      <p className="mt-1 max-w-[46ch] font-[family-name:var(--font-ibm-plex-sans)] text-xs leading-relaxed text-white/85 sm:text-[13px]">
                        {activeScene.caption}
                      </p>
                    </m.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* Interactive 3-Thumbnail Bento Switcher with gliding red active bar */}
              <div
                role="group"
                aria-label="Select gallery view"
                className="mt-3 grid grid-cols-3 gap-2.5 sm:gap-3"
              >
                {LANDMARK_SCENES.map((scene, index) => {
                  const isActive = index === activeIndex;
                  return (
                    <m.button
                      key={scene.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => selectScene(index)}
                      whileTap={reducedMotion ? undefined : { scale: 0.97 }}
                      transition={{ duration: 0.15 }}
                      className={`group relative flex flex-col overflow-hidden rounded-2xl border p-1.5 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-cta ${
                        isActive
                          ? "border-navy-950/20 bg-navy-950 text-white shadow-[0_12px_26px_rgba(1,11,47,0.16)]"
                          : "cursor-pointer border-border-subtle bg-mist/65 text-navy-950 hover:border-navy-800/35 hover:bg-mist"
                      }`}
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-navy-950">
                        <Image
                          src={scene.imageSrc}
                          alt=""
                          aria-hidden="true"
                          fill
                          sizes="(max-width: 640px) 30vw, 190px"
                          className={`object-cover transition-transform duration-300 ${
                            isActive
                              ? "scale-[1.03]"
                              : "opacity-85 group-hover:scale-105 group-hover:opacity-100"
                          }`}
                        />
                      </div>

                      <div className="relative mt-2 flex items-center justify-between gap-1 px-1 pb-0.5">
                        <span
                          className={`truncate font-heading text-[11px] font-bold sm:text-xs ${
                            isActive ? "text-white" : "text-navy-950"
                          }`}
                        >
                          {scene.tabLabel}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`h-1.5 w-1.5 shrink-0 rounded-full transition-colors ${
                            isActive ? "bg-brand-red" : "bg-navy-950/20"
                          }`}
                        />
                      </div>

                      {/* Gliding active accent bar */}
                      {isActive ? (
                        <m.span
                          layoutId={
                            reducedMotion ? undefined : `bar-${tabAccentId}`
                          }
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 32,
                          }}
                          aria-hidden="true"
                          className="absolute inset-x-3 bottom-0 h-[2.5px] rounded-full bg-brand-red"
                        />
                      ) : null}
                    </m.button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column (6 cols): Story + Tactile Feature Cards + Dark-Navy Hampankatta Desk Card */}
          <div className="lg:col-span-6">
            <h2
              id="mangalore-landmark-heading"
              className="font-heading text-[30px] font-bold leading-[1.12] tracking-[-0.025em] text-navy-950 sm:text-[38px]"
            >
              Travel across Mangalore and coastal Karnataka with our local team
            </h2>
            <p className="mt-3.5 max-w-[54ch] font-[family-name:var(--font-ibm-plex-sans)] text-[15px] leading-relaxed text-ink-muted sm:text-base">
              Operating directly from Hampankatta, TSM Travels handles daily
              Mangalore Airport (IXE) pickups, local city rides, temple circuits
              and Western Ghats outstation trips from a single local travel
              desk.
            </p>

            {/* 2 Refined Highlight Cards */}
            <div className="mt-6 grid gap-3.5 sm:grid-cols-2">
              <m.div
                whileTap={reducedMotion ? undefined : { scale: 0.985 }}
                transition={{ duration: 0.14 }}
                className="group flex items-start gap-3.5 rounded-2xl border border-border-subtle bg-mist/60 p-4 transition-colors duration-200 hover:border-navy-800/30 hover:bg-mist"
              >
                <span
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-950 text-white shadow-xs transition-colors group-hover:bg-navy-800"
                  aria-hidden="true"
                >
                  <Clock strokeWidth={1.85} className="h-5 w-5 text-brand-red" />
                </span>
                <div className="min-w-0">
                  <h3 className="font-heading text-[15px] font-bold text-navy-950 sm:text-base">
                    24/7 Local Dispatch
                  </h3>
                  <p className="mt-1 font-[family-name:var(--font-ibm-plex-sans)] text-xs leading-relaxed text-ink-muted sm:text-[13px]">
                    Early flights at Bajpe (IXE) and late train arrivals covered
                    round the clock.
                  </p>
                </div>
              </m.div>

              <m.div
                whileTap={reducedMotion ? undefined : { scale: 0.985 }}
                transition={{ duration: 0.14 }}
                className="group flex items-start gap-3.5 rounded-2xl border border-border-subtle bg-mist/60 p-4 transition-colors duration-200 hover:border-navy-800/30 hover:bg-mist"
              >
                <span
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-950 text-white shadow-xs transition-colors group-hover:bg-navy-800"
                  aria-hidden="true"
                >
                  <ShieldCheck
                    strokeWidth={1.85}
                    className="h-5 w-5 text-brand-red"
                  />
                </span>
                <div className="min-w-0">
                  <h3 className="font-heading text-[15px] font-bold text-navy-950 sm:text-base">
                    Clear Upfront Fare
                  </h3>
                  <p className="mt-1 font-[family-name:var(--font-ibm-plex-sans)] text-xs leading-relaxed text-ink-muted sm:text-[13px]">
                    Rate, toll and waiting terms confirmed on call or WhatsApp
                    before pickup.
                  </p>
                </div>
              </m.div>
            </div>

            {/* Signature Dark-Navy Hampankatta Desk Card */}
            <div className="mt-5 overflow-hidden rounded-[22px] bg-navy-950 p-5 text-white shadow-[0_18px_40px_rgba(1,11,47,0.18)] sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/12 pb-4">
                <div className="flex items-center gap-3">
                  <span
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-brand-red ring-1 ring-white/14"
                    aria-hidden="true"
                  >
                    <Building2 strokeWidth={1.85} className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-heading text-sm font-bold text-white sm:text-[15px]">
                      Hampankatta Desk
                    </p>
                    <p className="font-[family-name:var(--font-ibm-plex-sans)] text-xs text-white/75">
                      Ground Floor, GHS, Mangalore 575001
                    </p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/16 bg-white/[0.07] px-3 py-1 text-[11px] font-semibold text-white">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-brand-red"
                  />
                  <span>Open {BUSINESS.availability}</span>
                </span>
              </div>

              <ul className="mt-4 space-y-2.5">
                {SERVICE_CHECKPOINTS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-red-cta text-white"
                      aria-hidden="true"
                    >
                      <Check strokeWidth={2.7} className="h-2.5 w-2.5" />
                    </span>
                    <span className="font-[family-name:var(--font-ibm-plex-sans)] text-xs leading-relaxed text-white/88 sm:text-[13.5px]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 grid grid-cols-1 gap-2.5 sm:flex sm:flex-wrap sm:items-center">
                <Link
                  href="/about"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-red-cta pl-5 pr-4 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(214,13,18,0.28)] transition-colors hover:bg-brand-red focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>About our Hampankatta desk</span>
                  <ArrowRight
                    strokeWidth={2}
                    className="h-4 w-4"
                    aria-hidden="true"
                  />
                </Link>

                <a
                  href={deskWaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("whatsapp_click", {
                      location: "local_team_section",
                      label: "WhatsApp Hampankatta desk",
                    })
                  }
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-whatsapp px-5 text-sm font-semibold text-white transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  <span>WhatsApp desk</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
