"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import { m } from "motion/react";
import {
  Calendar,
  CarFront,
  ChevronDown,
  MapPin,
  Navigation,
  Pause,
  Phone,
  Play,
} from "lucide-react";
import { BUSINESS, buildWhatsAppUrl } from "@/data/business";
import {
  HERO_JOURNEY_STOPS,
  HERO_VEHICLES,
  type HeroJourneyStop,
  type HeroVehicleOption,
} from "@/data/hero-stops";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { trackEvent } from "@/lib/analytics";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { MangaloreRouteMap } from "@/components/home/MangaloreRouteMap";

const EASE = [0.16, 1, 0.3, 1] as const;
const AUTO_PLAY_MS = 6000;

function getLocalIsoDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${y}-${month}-${day}`;
}

function formatReadableDate(iso: string): string {
  if (!iso) return "Flexible date";
  const parsed = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return iso;
  return parsed.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function KukkePlaceholderBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#010B2F] via-[#022C82] to-[#01113F]"
    >
      {/* Stylized Western Ghats topographic elevation lines */}
      <svg
        viewBox="0 0 1440 820"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full opacity-35"
      >
        <path
          d="M 0 620 C 260 540, 480 430, 760 470 C 1020 508, 1210 380, 1440 310"
          fill="none"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="1.5"
        />
        <path
          d="M 0 690 C 290 610, 520 510, 800 545 C 1060 578, 1240 460, 1440 390"
          fill="none"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="1.25"
        />
        <path
          d="M 0 540 C 240 460, 450 360, 720 390 C 980 420, 1180 290, 1440 230"
          fill="none"
          stroke="rgba(255,255,255,0.14)"
          strokeWidth="1.25"
        />
        <path
          d="M 0 760 C 310 680, 560 595, 840 620 C 1100 644, 1270 540, 1440 475"
          fill="none"
          stroke="rgba(255,255,255,0.1)"
          strokeWidth="1"
        />
      </svg>

      {/* Clear owner placeholder marker positioned cleanly away from headline and map */}
      <div className="pointer-events-none absolute right-5 top-4 z-10 rounded-full border border-white/25 bg-navy-950/85 px-3 py-1 text-[11px] font-medium text-white/85 backdrop-blur-xs sm:right-8 lg:right-14 xl:right-20">
        Kukke Subramanya photo placeholder
      </div>
    </div>
  );
}

export function HeroSection() {
  const reducedMotion = useReducedMotion();
  const fieldPrefix = useId();
  const pickupId = `${fieldPrefix}-pickup`;
  const dropId = `${fieldPrefix}-drop`;
  const dateId = `${fieldPrefix}-date`;
  const vehicleId = `${fieldPrefix}-vehicle`;

  const [activeIndex, setActiveIndex] = useState(0);
  const [visitedIds, setVisitedIds] = useState<string[]>([
    HERO_JOURNEY_STOPS[0].id,
  ]);
  const [isPlaying, setIsPlaying] = useState(true);
  const [cycleKey, setCycleKey] = useState(0);

  const [pickup, setPickup] = useState("Mangalore");
  const [drop, setDrop] = useState(HERO_JOURNEY_STOPS[0].dropValue);
  const [date, setDate] = useState("");
  const [minDate, setMinDate] = useState("");
  const [vehicle, setVehicle] = useState<HeroVehicleOption>(HERO_VEHICLES[0]);
  const [formError, setFormError] = useState<string | null>(null);

  const pickupRef = useRef<HTMLInputElement>(null);
  const dropRef = useRef<HTMLInputElement>(null);

  const activeStop = HERO_JOURNEY_STOPS[activeIndex];

  // Hydrate today's local date client-side to avoid SSR timezone mismatches.
  useEffect(() => {
    const today = getLocalIsoDate();
    setMinDate(today);
    setDate((prev) => prev || today);
  }, []);

  // Tier 1 reduced motion: pause automatic cycling when user prefers reduced motion.
  useEffect(() => {
    if (reducedMotion) {
      setIsPlaying(false);
    }
  }, [reducedMotion]);

  // Auto-play through stops every 6 seconds while active and motion is permitted.
  useEffect(() => {
    if (!isPlaying || reducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => {
        const next = (prev + 1) % HERO_JOURNEY_STOPS.length;
        const nextStop = HERO_JOURNEY_STOPS[next];
        setDrop(nextStop.dropValue);
        setVisitedIds((seen) =>
          seen.includes(nextStop.id) ? seen : [...seen, nextStop.id]
        );
        return next;
      });
      setCycleKey((k) => k + 1);
    }, AUTO_PLAY_MS);

    return () => window.clearInterval(timer);
  }, [isPlaying, reducedMotion]);

  function stopAutoPlay() {
    setIsPlaying(false);
  }

  function handleSelectStop(stop: HeroJourneyStop) {
    const idx = HERO_JOURNEY_STOPS.findIndex((item) => item.id === stop.id);
    if (idx === -1) return;

    // User interaction stops auto-play and immediately updates Drop + backdrop.
    setIsPlaying(false);
    setActiveIndex(idx);
    setDrop(stop.dropValue);
    setFormError(null);
    setVisitedIds((seen) =>
      seen.includes(stop.id) ? seen : [...seen, stop.id]
    );
    setCycleKey((k) => k + 1);
  }

  function handleTogglePlay() {
    setIsPlaying((prev) => !prev);
    setCycleKey((k) => k + 1);
  }

  function handleBookingSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    stopAutoPlay();

    const cleanPickup = pickup.trim();
    const cleanDrop = drop.trim();

    if (cleanPickup.length < 2) {
      setFormError("Enter a pickup location to get your fare.");
      pickupRef.current?.focus();
      return;
    }

    if (cleanDrop.length < 2) {
      setFormError("Enter or choose a drop destination.");
      dropRef.current?.focus();
      return;
    }

    setFormError(null);

    const lines = [
      "Hi TSM Travels, please share the fare for this trip:",
      `Pickup: ${cleanPickup}`,
      `Drop: ${cleanDrop}`,
      `Date: ${formatReadableDate(date)}`,
      `Vehicle: ${vehicle}`,
    ];

    const url = buildWhatsAppUrl(lines.join("\n"));

    trackEvent("booking_form_submit", {
      location: "home_hero_booking_bar",
      label: `${cleanPickup} to ${cleanDrop}`,
      vehicle,
    });
    trackEvent("whatsapp_click", {
      location: "home_hero_booking_bar",
      label: cleanDrop,
      vehicle,
    });

    window.open(url, "_blank", "noopener,noreferrer");
  }

  const heroWaHref = buildWhatsAppUrl(
    `Hi TSM Travels, I need a taxi from Mangalore to ${activeStop.dropValue}. Please share the fare.`
  );

  return (
    <section
      aria-labelledby="hero-primary-heading"
      className="relative isolate flex w-full flex-col justify-between overflow-hidden bg-navy-950 text-white lg:min-h-[min(770px,calc(100svh-112px))]"
    >
      {/* Full-width crossfading destination photo layer */}
      <div className="pointer-events-none absolute inset-0 z-0">
        {HERO_JOURNEY_STOPS.map((stop, index) => {
          const isCurrent = index === activeIndex;
          const isVisited = visitedIds.includes(stop.id);
          if (!isVisited && !isCurrent) return null;

          return (
            <div
              key={stop.id}
              aria-hidden={!isCurrent}
              className={`absolute inset-0 transition-opacity ${
                reducedMotion ? "duration-150" : "duration-700"
              } ease-out ${isCurrent ? "opacity-100" : "opacity-0"}`}
            >
              {stop.imageSrc ? (
                <Image
                  src={stop.imageSrc}
                  alt={stop.imageAlt}
                  fill
                  preload={index === 0}
                  fetchPriority={index === 0 ? "high" : undefined}
                  loading={index === 0 ? undefined : "lazy"}
                  sizes="100vw"
                  className={`object-cover ${stop.imagePosition ?? "object-center"}`}
                />
              ) : (
                <KukkePlaceholderBackdrop />
              )}
            </div>
          );
        })}

        {/* Directional dark navy gradient on the left + bottom scrim for readable contrast over every photo */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(1,11,47,0.78)_0%,rgba(1,11,47,0.72)_42%,rgba(1,11,47,0.92)_100%)] lg:bg-[linear-gradient(100deg,rgba(1,11,47,0.96)_0%,rgba(1,11,47,0.88)_36%,rgba(1,11,47,0.56)_65%,rgba(1,11,47,0.34)_100%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-navy-950/92 via-navy-950/45 to-transparent"
        />
      </div>

      {/* Main Hero Foreground */}
      <div className="relative z-10 flex flex-1 flex-col justify-between px-5 pb-8 pt-7 sm:px-8 sm:pb-9 sm:pt-10 lg:px-14 lg:pb-8 lg:pr-24 lg:pt-10 xl:px-24 2xl:px-28">
        {/* Top Row: Left Headline & CTAs + Right Desktop SVG Road Map */}
        <div className="my-auto grid items-center gap-7 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Headline (reveals once on load via CSS, always readable under reduced motion) + Short Line + Call & WhatsApp */}
          <div className="tsm-hero-headline-enter lg:col-span-6 xl:col-span-5">
            <h1
              id="hero-primary-heading"
              className="flex flex-col items-start"
            >
              <span className="inline-flex items-center gap-2 font-[family-name:var(--font-ibm-plex-sans)] text-[13px] font-medium text-white/92 sm:text-sm">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-brand-red"
                />
                24/7 Taxi Service in Mangalore
              </span>
              <span className="mt-2.5 font-heading text-[36px] font-bold leading-[1.04] tracking-[-0.028em] text-white sm:text-[48px] lg:text-[56px] xl:text-[60px]">
                Where can we take you?
              </span>
            </h1>

            <p className="mt-3.5 max-w-[44ch] font-[family-name:var(--font-ibm-plex-sans)] text-[15px] leading-relaxed text-white/86 sm:text-base lg:text-[17px]">
              Private cabs, Innova Crysta and group coaches from Mangalore for
              airport transfers, temple trips and hill drives.
            </p>

            {/* Red Call and Green WhatsApp buttons */}
            <div className="mt-6 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
              <a
                href={BUSINESS.telHref}
                aria-label={`Call TSM Travels at ${BUSINESS.phoneDisplay}`}
                onClick={() => {
                  stopAutoPlay();
                  trackEvent("call_click", {
                    location: "home_hero",
                    label: "Call",
                  });
                }}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-red-cta px-4 text-[15px] font-semibold text-white shadow-[0_10px_24px_rgba(214,13,18,0.34)] transition-colors hover:bg-brand-red focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:min-h-[50px] sm:min-w-[136px] sm:px-6"
              >
                <Phone strokeWidth={2} className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
                <span>Call</span>
              </a>

              <a
                href={heroWaHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Message TSM Travels on WhatsApp"
                onClick={() => {
                  stopAutoPlay();
                  trackEvent("whatsapp_click", {
                    location: "home_hero",
                    label: activeStop.label,
                  });
                }}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-whatsapp px-4 text-[15px] font-semibold text-white shadow-[0_10px_24px_rgba(15,122,66,0.3)] transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:min-h-[50px] sm:min-w-[156px] sm:px-6"
              >
                <WhatsAppIcon className="h-[18px] w-[18px] shrink-0" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Desktop Right Column: Stylised Interactive SVG Road Map */}
          <div className="hidden lg:col-span-6 lg:block xl:col-span-7">
            <div className="ml-auto w-full max-w-[630px]">
              <MangaloreRouteMap
                activeStop={activeStop}
                onSelectStop={handleSelectStop}
                isPlaying={isPlaying}
                onTogglePlay={handleTogglePlay}
                reducedMotion={reducedMotion}
                cycleKey={cycleKey}
              />
            </div>
          </div>
        </div>

        {/* Mobile & Tablet (< lg): Simple Route Line + Swipeable Destination Chips */}
        <div className="mt-6 space-y-3 lg:hidden">
          {/* Simple horizontal route line (no large map on mobile) */}
          <div className="rounded-xl border border-white/16 bg-navy-950/66 px-3.5 py-3 backdrop-blur-md">
            <div className="flex items-center justify-between gap-2">
              <div className="flex min-w-0 flex-1 items-center gap-2.5">
                <span className="shrink-0 font-heading text-xs font-semibold text-white">
                  Mangalore
                </span>

                {/* Simple route line with car indicator */}
                <div
                  aria-hidden="true"
                  className="relative flex h-5 flex-1 items-center"
                >
                  <span className="h-[2px] w-full rounded-full bg-white/22" />
                  <m.span
                    key={`mobile-route-${activeStop.id}-${cycleKey}`}
                    initial={reducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{
                      duration: reducedMotion ? 0.15 : 0.65,
                      ease: EASE,
                    }}
                    className="absolute inset-y-0 left-0 my-auto h-[2.5px] w-full origin-left rounded-full bg-brand-red"
                  />
                  <m.span
                    key={`mobile-car-${activeStop.id}-${cycleKey}`}
                    initial={
                      reducedMotion
                        ? { left: "calc(100% - 20px)" }
                        : { left: "0px" }
                    }
                    animate={{ left: "calc(100% - 20px)" }}
                    transition={{
                      duration: reducedMotion ? 0.15 : 0.65,
                      ease: EASE,
                    }}
                    className="absolute top-1/2 flex h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full bg-white text-navy-950 shadow-sm"
                  >
                    <CarFront strokeWidth={2.2} className="h-3 w-3" />
                  </m.span>
                </div>

                <span className="shrink-0 font-heading text-xs font-semibold text-white">
                  {activeStop.shortLabel}
                </span>
              </div>

              <button
                type="button"
                onClick={handleTogglePlay}
                aria-pressed={!isPlaying}
                aria-label={
                  isPlaying ? "Pause destination tour" : "Play destination tour"
                }
                className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white"
              >
                {isPlaying ? (
                  <Pause strokeWidth={2} className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Play
                    strokeWidth={2}
                    className="h-3.5 w-3.5 translate-x-[0.5px]"
                    aria-hidden="true"
                  />
                )}
              </button>
            </div>
          </div>

          {/* Swipeable destination chips */}
          <div
            role="group"
            aria-label="Choose a destination from Mangalore"
            className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-2 overflow-x-auto px-5 pb-0.5 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
          >
            {HERO_JOURNEY_STOPS.map((stop) => {
              const isSelected = stop.id === activeStop.id;
              return (
                <button
                  key={stop.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleSelectStop(stop)}
                  className={`inline-flex min-h-[40px] shrink-0 snap-start cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border px-3.5 text-[13px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                    isSelected
                      ? "border-white/35 bg-red-cta text-white shadow-sm"
                      : "border-white/20 bg-navy-950/65 text-white/90 backdrop-blur-md hover:border-white/40 hover:bg-navy-800/80"
                  }`}
                >
                  <MapPin
                    strokeWidth={2}
                    className="h-3.5 w-3.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{stop.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom Glass-Style Booking Bar */}
        <form
          id="quick-booking"
          onSubmit={handleBookingSubmit}
          noValidate
          aria-label="Quick trip fare enquiry"
          className="mt-6 w-full rounded-2xl border border-white/18 bg-navy-950/74 p-3.5 shadow-[0_20px_50px_rgba(1,11,47,0.48)] backdrop-blur-xl sm:p-4 lg:mt-7 lg:p-3.5 lg:pr-4"
        >
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-[1.05fr_1.15fr_0.92fr_1.18fr_auto] lg:items-end lg:gap-2.5">
            {/* Pickup */}
            <div className="min-w-0">
              <label
                htmlFor={pickupId}
                className="mb-1.5 block font-[family-name:var(--font-ibm-plex-sans)] text-xs font-medium text-white/82"
              >
                Pickup
              </label>
              <div className="relative flex items-center">
                <MapPin
                  strokeWidth={2}
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3 h-4 w-4 text-brand-red"
                />
                <input
                  ref={pickupRef}
                  id={pickupId}
                  name="pickup"
                  type="text"
                  autoComplete="off"
                  value={pickup}
                  placeholder="Hampankatta, Bajpe, hotel..."
                  onFocus={stopAutoPlay}
                  onChange={(e) => {
                    stopAutoPlay();
                    setPickup(e.target.value);
                    if (formError) setFormError(null);
                  }}
                  className="h-12 w-full rounded-xl border border-white/18 bg-white/[0.09] pl-9 pr-3 font-[family-name:var(--font-ibm-plex-sans)] text-sm font-medium text-white placeholder:text-white/55 transition-colors hover:border-white/30 focus:border-white focus:bg-white/[0.14] focus:outline-none"
                />
              </div>
            </div>

            {/* Drop (auto-filled when selecting a stop) */}
            <div className="min-w-0">
              <label
                htmlFor={dropId}
                className="mb-1.5 block font-[family-name:var(--font-ibm-plex-sans)] text-xs font-medium text-white/82"
              >
                Drop
              </label>
              <div className="relative flex items-center">
                <Navigation
                  strokeWidth={2}
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3 h-4 w-4 text-white/80"
                />
                <input
                  ref={dropRef}
                  id={dropId}
                  name="drop"
                  type="text"
                  autoComplete="off"
                  value={drop}
                  placeholder="Airport (IXE), Udupi, Coorg..."
                  onFocus={stopAutoPlay}
                  onChange={(e) => {
                    stopAutoPlay();
                    setDrop(e.target.value);
                    if (formError) setFormError(null);
                  }}
                  className="h-12 w-full rounded-xl border border-white/18 bg-white/[0.09] pl-9 pr-3 font-[family-name:var(--font-ibm-plex-sans)] text-sm font-medium text-white placeholder:text-white/55 transition-colors hover:border-white/30 focus:border-white focus:bg-white/[0.14] focus:outline-none"
                />
              </div>
            </div>

            {/* Date */}
            <div className="min-w-0">
              <label
                htmlFor={dateId}
                className="mb-1.5 block font-[family-name:var(--font-ibm-plex-sans)] text-xs font-medium text-white/82"
              >
                Date
              </label>
              <div className="relative flex items-center">
                <Calendar
                  strokeWidth={2}
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3 h-4 w-4 text-white/80"
                />
                <input
                  id={dateId}
                  name="date"
                  type="date"
                  min={minDate || undefined}
                  value={date}
                  onFocus={stopAutoPlay}
                  onClick={(e) => {
                    stopAutoPlay();
                    e.currentTarget.showPicker?.();
                  }}
                  onChange={(e) => {
                    stopAutoPlay();
                    setDate(e.target.value);
                  }}
                  className="h-12 w-full cursor-pointer rounded-xl border border-white/18 bg-white/[0.09] pl-9 pr-3 font-[family-name:var(--font-ibm-plex-sans)] text-sm font-medium text-white [color-scheme:dark] [&::-webkit-calendar-picker-indicator]:opacity-0 transition-colors hover:border-white/30 focus:border-white focus:bg-white/[0.14] focus:outline-none"
                />
              </div>
            </div>

            {/* Vehicle */}
            <div className="min-w-0">
              <label
                htmlFor={vehicleId}
                className="mb-1.5 block font-[family-name:var(--font-ibm-plex-sans)] text-xs font-medium text-white/82"
              >
                Vehicle
              </label>
              <div className="relative flex items-center">
                <CarFront
                  strokeWidth={2}
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3 h-4 w-4 text-white/80"
                />
                <select
                  id={vehicleId}
                  name="vehicle"
                  value={vehicle}
                  onFocus={stopAutoPlay}
                  onChange={(e) => {
                    stopAutoPlay();
                    setVehicle(e.target.value as HeroVehicleOption);
                  }}
                  className="h-12 w-full cursor-pointer appearance-none rounded-xl border border-white/18 bg-white/[0.09] pl-9 pr-9 font-[family-name:var(--font-ibm-plex-sans)] text-sm font-medium text-white transition-colors hover:border-white/30 focus:border-white focus:bg-navy-950 focus:outline-none"
                >
                  {HERO_VEHICLES.map((option) => (
                    <option
                      key={option}
                      value={option}
                      className="bg-navy-950 text-white"
                    >
                      {option}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  strokeWidth={2}
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 h-4 w-4 text-white/75"
                />
              </div>
            </div>

            {/* Submit: Get fare on WhatsApp */}
            <div className="md:col-span-2 lg:col-span-1">
              <button
                type="submit"
                className="inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-whatsapp px-5 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(15,122,66,0.32)] transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <WhatsAppIcon className="h-[18px] w-[18px] shrink-0" />
                <span>Get fare on WhatsApp</span>
              </button>
            </div>
          </div>

          {formError ? (
            <p
              role="alert"
              className="mt-2.5 text-xs font-medium text-[#FFB4B5]"
            >
              {formError}
            </p>
          ) : null}
        </form>
      </div>
    </section>
  );
}
