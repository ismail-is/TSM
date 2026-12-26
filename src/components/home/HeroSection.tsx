"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeftRight,
  ArrowRight,
  Calendar,
  CarFront,
  ChevronDown,
  MapPin,
  Navigation,
  Phone,
} from "lucide-react";
import { BUSINESS, buildWhatsAppUrl } from "@/data/business";
import {
  HERO_JOURNEY_STOPS,
  HERO_VEHICLES,
  type HeroVehicleOption,
} from "@/data/hero-stops";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { trackEvent } from "@/lib/analytics";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

const AUTO_PLAY_MS = 6000;

const PICKUP_SUGGESTIONS = [
  "Hampankatta, Mangalore",
  "Mangalore Airport (IXE)",
  "Mangalore Central Railway Station",
  "Mangalore Junction Railway Station",
  "Kadri, Mangalore",
  "Bejai, Mangalore",
  "Kankanady, Mangalore",
  "Surathkal",
  "Ullal",
  "Manipal",
  "Udupi",
];

const DROP_SUGGESTIONS = [
  "Mangalore Airport (IXE)",
  "Udupi",
  "Manipal",
  "Bekal",
  "Dharmasthala",
  "Kukke Subramanya",
  "Kollur",
  "Coorg",
  "Murudeshwar",
  "Mysore",
  "Bangalore",
  "Goa",
];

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

function KukkeContourBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#010B2F] via-[#022C82] to-[#01113F]"
    >
      <svg
        viewBox="0 0 1440 820"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full opacity-35"
      >
        <path
          d="M 0 620 C 260 540, 480 430, 760 470 C 1020 508, 1210 380, 1440 310"
          fill="none"
          stroke="rgba(255,255,255,0.24)"
          strokeWidth="1.5"
        />
        <path
          d="M 0 690 C 290 610, 520 510, 800 545 C 1060 578, 1240 460, 1440 390"
          fill="none"
          stroke="rgba(255,255,255,0.18)"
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
  const pickupListId = `${fieldPrefix}-pickup-list`;
  const dropListId = `${fieldPrefix}-drop-list`;

  const [activeIndex, setActiveIndex] = useState(0);
  const [visitedIds, setVisitedIds] = useState<string[]>([
    HERO_JOURNEY_STOPS[0].id,
  ]);

  const [pickup, setPickup] = useState("Mangalore");
  const [drop, setDrop] = useState(HERO_JOURNEY_STOPS[0].dropValue);
  const [date, setDate] = useState("");
  const [minDate, setMinDate] = useState("");
  const [vehicle, setVehicle] = useState<HeroVehicleOption>(HERO_VEHICLES[0]);
  const [formError, setFormError] = useState<string | null>(null);
  const [swapSpin, setSwapSpin] = useState(false);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const pickupRef = useRef<HTMLInputElement>(null);
  const dropRef = useRef<HTMLInputElement>(null);
  const dateRef = useRef<HTMLInputElement>(null);

  // Hydrate today's local date client-side to avoid SSR timezone mismatches.
  useEffect(() => {
    const today = getLocalIsoDate();
    setMinDate(today);
    setDate((prev) => prev || today);
  }, []);

  // Quietly crossfade background photography without changing the user's form inputs.
  useEffect(() => {
    if (reducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_JOURNEY_STOPS.length);
    }, AUTO_PLAY_MS);

    return () => window.clearInterval(timer);
  }, [reducedMotion]);

  useEffect(() => {
    const currentStop = HERO_JOURNEY_STOPS[activeIndex];
    if (!currentStop) return;
    setVisitedIds((seen) =>
      seen.includes(currentStop.id) ? seen : [...seen, currentStop.id]
    );
  }, [activeIndex]);

  function handleSwapLocations() {
    setPickup(drop);
    setDrop(pickup);
    setFormError(null);
    setSwapSpin((prev) => !prev);
  }

  function handleBookingSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const cleanPickup = pickup.trim();
    const cleanDrop = drop.trim();

    if (cleanPickup.length < 2) {
      setFormError("Please enter a pickup location to get your fare.");
      pickupRef.current?.focus();
      return;
    }

    if (cleanDrop.length < 2) {
      setFormError("Please enter or choose a drop destination.");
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

    setSubmittedUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  const heroWaHref = buildWhatsAppUrl(
    `Hi TSM Travels, I need a taxi from ${pickup.trim() || "Mangalore"} to ${drop.trim() || "Airport (IXE)"}. Please share the fare.`
  );

  return (
    <section
      aria-labelledby="hero-primary-heading"
      className="relative isolate flex w-full flex-col justify-between overflow-hidden bg-navy-950 text-white lg:min-h-[min(640px,calc(100svh-104px))]"
    >
      {/* Full-width crossfading destination photography (completely unobstructed on desktop) */}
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
                  decoding={index === 0 ? "sync" : "async"}
                  sizes="100vw"
                  className={`object-cover ${stop.imagePosition ?? "object-center"}`}
                />
              ) : (
                <KukkeContourBackdrop />
              )}
            </div>
          );
        })}

        {/* Directional dark navy scrim on left for crisp text legibility; clear bright window on right */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(1,11,47,0.84)_0%,rgba(1,11,47,0.72)_45%,rgba(1,11,47,0.88)_100%)] lg:bg-[linear-gradient(98deg,rgba(1,11,47,0.94)_0%,rgba(1,11,47,0.84)_38%,rgba(1,11,47,0.42)_68%,rgba(1,11,47,0.16)_100%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-navy-950/88 via-navy-950/38 to-transparent"
        />
      </div>

      {/* Main Hero Foreground */}
      <div className="relative z-10 flex flex-1 flex-col justify-between px-5 pb-7 pt-7 sm:px-8 sm:pb-8 sm:pt-10 lg:px-14 lg:pb-9 lg:pr-24 lg:pt-12 xl:px-20 xl:pr-24 2xl:px-28">
        {/* Open Editorial Hero Headline + Direct Actions */}
        <div className="tsm-hero-headline-enter my-auto max-w-[660px] py-2 lg:py-6">
          <h1
            id="hero-primary-heading"
            className="flex flex-col items-start"
          >
            <span className="font-[family-name:var(--font-ibm-plex-sans)] text-[13px] font-medium tracking-[0.01em] text-white/88 sm:text-sm">
              24/7 Taxi Service · Hampankatta, Mangalore
            </span>
            <span className="mt-3 text-balance font-heading text-[36px] font-bold leading-[1.06] tracking-[-0.028em] text-white sm:text-[48px] lg:text-[56px] xl:text-[62px]">
              Your cab in Mangalore, ready day and night.
            </span>
          </h1>

          <p className="mt-4 max-w-[54ch] font-[family-name:var(--font-ibm-plex-sans)] text-[15px] leading-relaxed text-white/88 sm:text-base lg:text-[17px]">
            Private Sedans, Innova Crysta, 12-seat Tempo Travellers and group
            buses for Bajpe Airport (IXE) pickups, coastal temple runs and
            outstation drives across Karnataka.
          </p>

          {/* Direct Call & WhatsApp CTAs + Secondary Fleet Link */}
          <div className="mt-7 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3.5">
            <a
              href={BUSINESS.telHref}
              aria-label={`Call TSM Travels at ${BUSINESS.phoneDisplay}`}
              onClick={() =>
                trackEvent("call_click", {
                  location: "home_hero",
                  label: "Call",
                })
              }
              className="inline-flex min-h-[50px] items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-red-cta px-4 text-[15px] font-semibold tabular-nums text-white shadow-[0_10px_24px_rgba(214,13,18,0.34)] transition-colors duration-150 hover:bg-brand-red focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-6"
            >
              <Phone
                strokeWidth={2}
                className="h-[18px] w-[18px] shrink-0"
                aria-hidden="true"
              />
              <span className="sm:hidden">Call</span>
              <span className="hidden sm:inline">
                Call {BUSINESS.phoneDisplay}
              </span>
            </a>

            <a
              href={heroWaHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Message TSM Travels on WhatsApp"
              onClick={() =>
                trackEvent("whatsapp_click", {
                  location: "home_hero",
                  label: drop.trim() || "Hero WhatsApp",
                })
              }
              className="inline-flex min-h-[50px] items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-whatsapp px-4 text-[15px] font-semibold text-white shadow-[0_10px_24px_rgba(15,122,66,0.3)] transition-opacity duration-150 hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-6"
            >
              <WhatsAppIcon className="h-[18px] w-[18px] shrink-0" />
              <span className="sm:hidden">WhatsApp</span>
              <span className="hidden sm:inline">WhatsApp Fare</span>
            </a>

            <Link
              href="/fleet"
              className="group col-span-2 inline-flex min-h-[44px] w-fit items-center gap-1.5 whitespace-nowrap px-1 text-sm font-semibold text-white/90 underline-offset-4 transition-colors duration-150 hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:col-span-1 sm:ml-2"
            >
              <span>View vehicles &amp; seating</span>
              <ArrowRight
                strokeWidth={2}
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        {/* Clean Single-Row High-Contrast White Booking Bar */}
        <form
          id="quick-booking"
          onSubmit={handleBookingSubmit}
          noValidate
          aria-label="Quick trip fare enquiry"
          className="mt-8 w-full overflow-hidden rounded-2xl bg-white text-ink shadow-[0_24px_60px_rgba(1,11,47,0.38)] ring-1 ring-black/5"
        >
          <div className="flex flex-col lg:flex-row lg:items-stretch">
            <div className="grid flex-1 grid-cols-1 divide-y divide-border-subtle md:grid-cols-2 md:divide-y-0 lg:grid-cols-[1.05fr_1.15fr_0.82fr_0.98fr] lg:divide-x">
              {/* Pickup */}
              <div className="relative flex min-w-0 flex-col justify-center px-4 py-3 transition-colors focus-within:bg-[#F8FAFF] hover:bg-[#FAFBFD] sm:px-5 md:pr-7 lg:py-3.5 lg:pr-7">
                <label
                  htmlFor={pickupId}
                  className="font-[family-name:var(--font-ibm-plex-sans)] text-[11px] font-semibold tracking-[0.01em] text-ink-muted"
                >
                  Pickup
                </label>
                <div className="mt-1 flex items-center gap-2.5">
                  <MapPin
                    strokeWidth={2.1}
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-red-cta"
                  />
                  <input
                    ref={pickupRef}
                    id={pickupId}
                    name="pickup"
                    type="text"
                    list={pickupListId}
                    autoComplete="off"
                    value={pickup}
                    placeholder="Hampankatta, Bajpe, hotel..."
                    onChange={(e) => {
                      setPickup(e.target.value);
                      if (formError) setFormError(null);
                    }}
                    className="w-full min-w-0 bg-transparent font-[family-name:var(--font-ibm-plex-sans)] text-base font-semibold text-ink lg:text-[15px] placeholder:font-normal placeholder:text-ink-muted/65 focus:outline-none"
                  />
                </div>
                <datalist id={pickupListId}>
                  {PICKUP_SUGGESTIONS.map((place) => (
                    <option key={place} value={place} />
                  ))}
                </datalist>

                {/* Swap Pickup & Drop button sitting cleanly on the divider */}
                <button
                  type="button"
                  onClick={handleSwapLocations}
                  aria-label="Swap pickup and drop locations"
                  title="Swap pickup and drop"
                  className="absolute bottom-[-16px] right-4 z-10 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-border-subtle bg-white text-navy-950 shadow-sm transition-all duration-150 hover:border-navy-800/40 hover:bg-mist focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-800 md:bottom-auto md:right-[-16px] md:top-1/2 md:-translate-y-1/2"
                >
                  <ArrowLeftRight
                    strokeWidth={2}
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      swapSpin ? "rotate-180" : "rotate-0"
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </div>

              {/* Drop */}
              <div className="relative flex min-w-0 flex-col justify-center border-border-subtle px-4 py-3 transition-colors focus-within:bg-[#F8FAFF] hover:bg-[#FAFBFD] sm:px-5 md:border-l md:pl-7 lg:border-l-0 lg:py-3.5 lg:pl-7">
                <label
                  htmlFor={dropId}
                  className="font-[family-name:var(--font-ibm-plex-sans)] text-[11px] font-semibold tracking-[0.01em] text-ink-muted"
                >
                  Drop
                </label>
                <div className="mt-1 flex items-center gap-2.5 pr-10 md:pr-0">
                  <Navigation
                    strokeWidth={2.1}
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-navy-800"
                  />
                  <input
                    ref={dropRef}
                    id={dropId}
                    name="drop"
                    type="text"
                    list={dropListId}
                    autoComplete="off"
                    value={drop}
                    placeholder="Airport (IXE), Udupi, Coorg..."
                    onChange={(e) => {
                      setDrop(e.target.value);
                      if (formError) setFormError(null);
                    }}
                    className="w-full min-w-0 bg-transparent font-[family-name:var(--font-ibm-plex-sans)] text-base font-semibold text-ink lg:text-[15px] placeholder:font-normal placeholder:text-ink-muted/65 focus:outline-none"
                  />
                </div>
                <datalist id={dropListId}>
                  {DROP_SUGGESTIONS.map((place) => (
                    <option key={place} value={place} />
                  ))}
                </datalist>
              </div>

              {/* Travel date */}
              <div
                onClick={() => {
                  try {
                    dateRef.current?.showPicker?.();
                  } catch {
                    // Safari / cross-origin iframes may disallow programmatic showPicker
                  }
                  dateRef.current?.focus();
                }}
                className="flex min-w-0 cursor-pointer flex-col justify-center border-border-subtle px-4 py-3 transition-colors focus-within:bg-[#F8FAFF] hover:bg-[#FAFBFD] sm:px-5 md:border-t lg:border-t-0 lg:py-3.5"
              >
                <label
                  htmlFor={dateId}
                  className="cursor-pointer font-[family-name:var(--font-ibm-plex-sans)] text-[11px] font-semibold tracking-[0.01em] text-ink-muted"
                >
                  Travel date
                </label>
                <div className="mt-1 flex items-center gap-2.5">
                  <Calendar
                    strokeWidth={2.1}
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-navy-800"
                  />
                  <input
                    ref={dateRef}
                    id={dateId}
                    name="date"
                    type="date"
                    min={minDate || undefined}
                    value={date}
                    onClick={(e) => {
                      e.stopPropagation();
                      try {
                        e.currentTarget.showPicker?.();
                      } catch {
                        // Ignore showPicker restriction and let native date input open
                      }
                    }}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full min-w-0 cursor-pointer bg-transparent font-[family-name:var(--font-ibm-plex-sans)] text-base font-semibold tabular-nums text-ink lg:text-[15px] [color-scheme:light] [&::-webkit-calendar-picker-indicator]:hidden focus:outline-none"
                  />
                </div>
              </div>

              {/* Vehicle */}
              <div className="flex min-w-0 flex-col justify-center border-border-subtle px-4 py-3 transition-colors focus-within:bg-[#F8FAFF] hover:bg-[#FAFBFD] sm:px-5 md:border-l md:border-t lg:border-l-0 lg:border-t-0 lg:py-3.5">
                <label
                  htmlFor={vehicleId}
                  className="font-[family-name:var(--font-ibm-plex-sans)] text-[11px] font-semibold tracking-[0.01em] text-ink-muted"
                >
                  Vehicle
                </label>
                <div className="relative mt-1 flex items-center gap-2.5">
                  <CarFront
                    strokeWidth={2.1}
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-navy-800"
                  />
                  <select
                    id={vehicleId}
                    name="vehicle"
                    value={vehicle}
                    onChange={(e) =>
                      setVehicle(e.target.value as HeroVehicleOption)
                    }
                    className="w-full min-w-0 cursor-pointer appearance-none bg-transparent pr-6 font-[family-name:var(--font-ibm-plex-sans)] text-base font-semibold text-ink lg:text-[15px] focus:outline-none"
                  >
                    {HERO_VEHICLES.map((option) => (
                      <option
                        key={option}
                        value={option}
                        className="bg-white text-ink"
                      >
                        {option}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    strokeWidth={2}
                    aria-hidden="true"
                    className="pointer-events-none absolute right-0 h-4 w-4 text-ink-muted"
                  />
                </div>
              </div>
            </div>

            {/* Primary WhatsApp Fare Submit Action */}
            <div className="flex shrink-0 items-center border-t border-border-subtle bg-white p-3 lg:border-l lg:border-t-0 lg:p-2.5">
              <button
                type="submit"
                className="inline-flex h-[52px] w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-whatsapp px-6 text-[15px] font-semibold text-white shadow-[0_8px_20px_rgba(15,122,66,0.24)] transition-colors duration-150 hover:bg-[#0c6637] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-950 lg:h-full lg:min-h-[54px] lg:w-auto"
              >
                <WhatsAppIcon className="h-[18px] w-[18px] shrink-0" />
                <span>Get fare on WhatsApp</span>
              </button>
            </div>
          </div>

          {formError ? (
            <div
              role="alert"
              className="border-t border-[#FECDCA] bg-[#FEF3F2] px-4 py-2.5 text-[13px] font-medium text-[#B42318] sm:px-5"
            >
              {formError}
            </div>
          ) : null}
          {submittedUrl && !formError ? (
            <div
              role="status"
              className="border-t border-whatsapp/25 bg-[#F2FBF5] px-4 py-2.5 text-[13px] font-medium text-ink sm:px-5"
            >
              WhatsApp message ready. If WhatsApp did not open automatically,{" "}
              <a
                href={submittedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-whatsapp underline underline-offset-4"
              >
                open WhatsApp here
              </a>
              .
            </div>
          ) : null}
        </form>
      </div>
    </section>
  );
}
