"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import {
  CarFront,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Navigation,
  Pause,
  Plane,
  Play,
} from "lucide-react";

interface TickerItem {
  id: string;
  tag: string;
  label: string;
  detail: string;
  mobileText: string;
  href: string;
  icon: "plane" | "route" | "fleet" | "pin";
}

const TICKER_ITEMS: TickerItem[] = [
  {
    id: "ixe",
    tag: "IXE",
    label: "Mangalore Airport (IXE)",
    detail: "24/7 Bajpe pickup & drop",
    mobileText: "IXE Airport 24/7 pickup",
    href: "/airport-taxi-mangalore",
    icon: "plane",
  },
  {
    id: "udupi",
    tag: "60 km",
    label: "Udupi & Manipal",
    detail: "One-way & return cabs",
    mobileText: "Udupi & Manipal (~60 km)",
    href: "/mangalore-to-udupi-taxi",
    icon: "route",
  },
  {
    id: "coorg",
    tag: "135 km",
    label: "Coorg (Madikeri)",
    detail: "Innova & Tempo Traveller tours",
    mobileText: "Coorg hill tours (~135 km)",
    href: "/mangalore-to-coorg-taxi",
    icon: "route",
  },
  {
    id: "temples",
    tag: "Temples",
    label: "Dharmasthala & Kukke",
    detail: "Same-day & overnight darshan",
    mobileText: "Dharmasthala & Kukke cabs",
    href: "/mangalore-to-dharmasthala-taxi",
    icon: "route",
  },
  {
    id: "fleet",
    tag: "4–49",
    label: "Full Mangalore Fleet",
    detail: "Sedan, Ertiga, Innova, TT & Buses",
    mobileText: "4 to 49 seat fleet & buses",
    href: "/fleet",
    icon: "fleet",
  },
  {
    id: "desk",
    tag: "Desk",
    label: "Hampankatta Office",
    detail: "Ground Floor, GHS, Mangalore 575001",
    mobileText: "Hampankatta office, 575001",
    href: "/contact",
    icon: "pin",
  },
];

function TickerIcon({ kind }: { kind: TickerItem["icon"] }) {
  const cls = "h-3.5 w-3.5 shrink-0 text-brand-red";
  if (kind === "plane")
    return <Plane strokeWidth={2} className={cls} aria-hidden="true" />;
  if (kind === "fleet")
    return <CarFront strokeWidth={2} className={cls} aria-hidden="true" />;
  if (kind === "pin")
    return <MapPin strokeWidth={2} className={cls} aria-hidden="true" />;
  return <Navigation strokeWidth={2} className={cls} aria-hidden="true" />;
}

function DesktopTickerStrip({ hidden = false }: { hidden?: boolean }) {
  return (
    <div
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center gap-2 pr-2"
    >
      {TICKER_ITEMS.map((item) => (
        <Link
          key={item.id}
          href={item.href}
          tabIndex={hidden ? -1 : undefined}
          className="group inline-flex min-h-[30px] shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-white/90 transition-colors hover:border-white/25 hover:bg-white/[0.11] hover:text-white focus-visible:outline-2 focus-visible:outline-white"
        >
          <TickerIcon kind={item.icon} />
          <span className="font-semibold text-white">{item.label}</span>
          <span className="text-white/75">{item.detail}</span>
          <ChevronRight
            strokeWidth={2}
            className="h-3 w-3 text-white/45 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-white"
            aria-hidden="true"
          />
        </Link>
      ))}
    </div>
  );
}

export function TopDispatchBar() {
  const prefersReduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [mobileIndex, setMobileIndex] = useState(0);
  const [slideDir, setSlideDir] = useState<1 | -1>(1);
  const touchStartX = useRef<number | null>(null);

  // Advance mobile dispatch highlight calmly every 4s (resets whenever user steps manually)
  useEffect(() => {
    if (paused || prefersReduced) return;
    const id = window.setInterval(() => {
      setSlideDir(1);
      setMobileIndex((prev) => (prev + 1) % TICKER_ITEMS.length);
    }, 4000);
    return () => window.clearInterval(id);
  }, [paused, prefersReduced, mobileIndex]);

  function stepMobile(delta: 1 | -1) {
    setSlideDir(delta);
    setMobileIndex(
      (prev) => (prev + delta + TICKER_ITEMS.length) % TICKER_ITEMS.length
    );
  }

  function handleTouchStart(e: React.TouchEvent<HTMLDivElement>) {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  }

  function handleTouchEnd(e: React.TouchEvent<HTMLDivElement>) {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const dx = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) >= 36) {
      stepMobile(dx < 0 ? 1 : -1);
    }
  }

  const currentMobileItem = TICKER_ITEMS[mobileIndex];
  const progressPct = ((mobileIndex + 1) / TICKER_ITEMS.length) * 100;

  return (
    <div
      aria-label="Live Mangalore dispatch updates"
      className="relative border-b border-white/10 bg-[#00061B] text-white"
    >
      {/* Subtle 2px signature top hairline accent */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-gradient-to-r from-navy-950 via-brand-red/85 to-navy-950"
      />

      {/* MOBILE & COMPACT TABLET (< md): Touch-friendly swipeable live dispatch bar */}
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="flex min-h-[42px] w-full items-center justify-between gap-2 px-3.5 sm:px-6 md:hidden"
      >
        {/* Left live status pill */}
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.07] px-2.5 py-1 text-[11px] font-semibold tracking-wide text-white">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            {!prefersReduced ? (
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-red opacity-70" />
            ) : null}
            <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-red" />
          </span>
          <span className="tabular-nums">24/7</span>
          <span className="hidden text-white/75 sm:inline">Live Desk</span>
        </span>

        {/* Center tappable animated highlight — concise labels so nothing clips even at 360px */}
        <div className="relative flex min-w-0 flex-1 items-center overflow-hidden">
          <AnimatePresence mode="wait" initial={false}>
            <m.div
              key={currentMobileItem.id}
              initial={
                prefersReduced
                  ? false
                  : { opacity: 0, y: slideDir > 0 ? 8 : -8 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={
                prefersReduced
                  ? { opacity: 0 }
                  : { opacity: 0, y: slideDir > 0 ? -8 : 8 }
              }
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="w-full"
            >
              <Link
                href={currentMobileItem.href}
                className="flex min-h-[40px] items-center justify-between gap-1.5 rounded-lg px-1.5 text-xs font-medium text-white/95 transition-colors active:bg-white/10 focus-visible:outline-2 focus-visible:outline-white sm:text-[13px]"
              >
                <span className="flex min-w-0 items-center gap-1.5">
                  <TickerIcon kind={currentMobileItem.icon} />
                  <span className="truncate font-semibold text-white">
                    {currentMobileItem.mobileText}
                  </span>
                </span>
                <ChevronRight
                  strokeWidth={2}
                  className="h-3.5 w-3.5 shrink-0 text-white/55"
                  aria-hidden="true"
                />
              </Link>
            </m.div>
          </AnimatePresence>
        </div>

        {/* Right unified prev/next stepper pill (clean single control group) */}
        <div className="inline-flex shrink-0 items-center rounded-full border border-white/14 bg-white/[0.06] p-0.5">
          <button
            type="button"
            onClick={() => stepMobile(-1)}
            aria-label="Previous dispatch update"
            className="inline-flex h-8 w-8 cursor-pointer touch-manipulation items-center justify-center rounded-full text-white/85 transition-colors hover:bg-white/12 hover:text-white active:bg-white/20 focus-visible:outline-2 focus-visible:outline-white"
          >
            <ChevronLeft strokeWidth={2.2} className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <span
            aria-hidden="true"
            className="hidden px-1 text-[10px] font-semibold tabular-nums text-white/60 sm:inline"
          >
            {mobileIndex + 1}/{TICKER_ITEMS.length}
          </span>
          <button
            type="button"
            onClick={() => stepMobile(1)}
            aria-label="Next dispatch update"
            className="inline-flex h-8 w-8 cursor-pointer touch-manipulation items-center justify-center rounded-full text-white/85 transition-colors hover:bg-white/12 hover:text-white active:bg-white/20 focus-visible:outline-2 focus-visible:outline-white"
          >
            <ChevronRight strokeWidth={2.2} className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Subtle 2px progress track under mobile bar showing active route step */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-white/[0.06] md:hidden"
      >
        <div
          className="h-full bg-brand-red transition-[width] duration-300 ease-out"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* TABLET & DESKTOP (md+): Pill-framed smooth horizontal marquee ticker aligned to master grid */}
      <div className="hidden h-[42px] w-full items-center gap-3 px-5 sm:px-8 md:flex lg:px-14 xl:px-20 2xl:px-28">
        {/* Left live status badge */}
        <div className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/14 bg-white/[0.06] px-3 py-1 text-xs font-semibold text-white">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            {!prefersReduced ? (
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-red opacity-70" />
            ) : null}
            <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-red" />
          </span>
          <span className="whitespace-nowrap">24/7 Dispatch</span>
        </div>

        {/* Center edge-feathered pill marquee */}
        <div className="tsm-marquee-group relative min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_32px,black_calc(100%-32px),transparent)]">
          <div
            className={`tsm-marquee-track ${
              paused ? "tsm-marquee-paused" : ""
            }`}
          >
            <DesktopTickerStrip />
            <DesktopTickerStrip hidden />
          </div>
        </div>

        {/* Right utility cluster: Pause toggle + Hampankatta Office pill */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => setPaused((prev) => !prev)}
            aria-pressed={paused}
            aria-label={
              paused ? "Resume dispatch ticker" : "Pause dispatch ticker"
            }
            title={paused ? "Resume ticker" : "Pause ticker"}
            className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-white/14 bg-white/[0.06] text-white/80 transition-colors hover:border-white/35 hover:bg-white/12 hover:text-white focus-visible:outline-2 focus-visible:outline-white"
          >
            {paused ? (
              <Play
                strokeWidth={2}
                className="h-3 w-3 translate-x-[0.5px]"
                aria-hidden="true"
              />
            ) : (
              <Pause strokeWidth={2} className="h-3 w-3" aria-hidden="true" />
            )}
          </button>

          <Link
            href="/contact"
            className="inline-flex min-h-[28px] items-center gap-1.5 whitespace-nowrap rounded-full border border-white/14 bg-white/[0.06] px-3 text-xs font-medium text-white/90 transition-colors hover:border-white/30 hover:bg-white/14 hover:text-white focus-visible:outline-2 focus-visible:outline-white"
          >
            <MapPin
              strokeWidth={2}
              className="h-3.5 w-3.5 shrink-0 text-brand-red"
              aria-hidden="true"
            />
            <span className="hidden xl:inline">Hampankatta, Mangalore</span>
            <span className="xl:hidden">Hampankatta Desk</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
