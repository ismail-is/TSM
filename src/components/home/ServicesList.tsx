"use client";

import { useId, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, m } from "motion/react";
import {
  ArrowRight,
  Bus,
  BusFront,
  CarFront,
  Check,
  ChevronDown,
  ChevronRight,
  Compass,
  Heart,
  MapPin,
  Navigation,
  Phone,
  Plane,
  Users,
} from "lucide-react";
import { BUSINESS, buildWhatsAppUrl } from "@/data/business";
import { SERVICES } from "@/data/services";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { trackEvent } from "@/lib/analytics";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

const EASE = [0.16, 1, 0.3, 1] as const;

interface FeaturedServiceMode {
  id: string;
  shortLabel: string;
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
  href: string;
  ctaLabel: string;
  whatsappText: string;
  icon: typeof Plane;
}

const FEATURED_SERVICES: FeaturedServiceMode[] = [
  {
    id: "airport",
    shortLabel: "Airport (IXE)",
    title: "Mangalore Airport (IXE) Taxi",
    tagline: "Bajpe terminal pickups & drops, day and night",
    description:
      "Pre-booked pickups and early-morning drops at Mangalore International Airport (IXE) for city hotels, Manipal, Udupi, Bekal and Coorg.",
    highlights: [
      "Day and night Bajpe terminal coverage",
      "Driver name and number shared before pickup",
      "Sedan, Ertiga, Innova Crysta and 12-seat TT options",
    ],
    href: "/airport-taxi-mangalore",
    ctaLabel: "Explore airport taxi",
    whatsappText:
      "Hi TSM Travels, I need a Mangalore Airport (IXE) pickup or drop. Please share the fare.",
    icon: Plane,
  },
  {
    id: "local",
    shortLabel: "Local Cabs",
    title: "Local City Cabs in Mangalore",
    tagline: "Hampankatta, Kadri, Surathkal & Ullal rides",
    description:
      "Point-to-point drops, hospital visits, railway station pickups and half-day city darshan cabs covering Kudroli, Kadri and coastal beaches.",
    highlights: [
      "Direct dispatch from our Hampankatta desk",
      "Mangalore Central & Junction station pickups",
      "Clear fare confirmed before your ride starts",
    ],
    href: "/fleet",
    ctaLabel: "View local cabs",
    whatsappText:
      "Hi TSM Travels, I need a local cab in Mangalore city. Please share the fare.",
    icon: MapPin,
  },
  {
    id: "outstation",
    shortLabel: "Outstation",
    title: "Outstation & Temple Tour Cabs",
    tagline: "Udupi, Dharmasthala, Kukke, Coorg, Mysore & Goa",
    description:
      "One-way highway drops and multi-day family tours across coastal Karnataka, Western Ghats hill stations, Kerala and Goa with experienced ghat drivers.",
    highlights: [
      "One-way drops or same-day return darshan cabs",
      "Local drivers experienced on Sampaje & Charmadi Ghats",
      "Flexible stops for family temple circuits",
    ],
    href: "/outstation-taxi-mangalore",
    ctaLabel: "See outstation routes",
    whatsappText:
      "Hi TSM Travels, I want to book an outstation cab from Mangalore. Please share the fare.",
    icon: Navigation,
  },
  {
    id: "group",
    shortLabel: "Tempo & Bus",
    title: "Tempo Traveller, Mini Bus & Coaches",
    tagline: "12, 22, 25, 33 & 49 seat group travel",
    description:
      "Keep joint families, pilgrimage groups, college tours and corporate outings travelling together comfortably in one dedicated vehicle.",
    highlights: [
      "12-seat Tempo Traveller for temple & hill tours",
      "22-seat Mini Bus for wedding guests and offices",
      "25, 33 and 49-seat buses for large events",
    ],
    href: "/tempo-traveller-mangalore",
    ctaLabel: "Explore group vehicles",
    whatsappText:
      "Hi TSM Travels, I need a Tempo Traveller, Mini Bus or Bus in Mangalore. Please share the fare.",
    icon: Bus,
  },
  {
    id: "wedding",
    shortLabel: "Wedding Cars",
    title: "Wedding Cars & Guest Shuttles",
    tagline: "Chauffeur-driven cars and venue transfers",
    description:
      "Clean, well-presented cars for wedding families alongside coordinated airport pickups and hotel-to-venue shuttles for arriving guests.",
    highlights: [
      "Punctual chauffeur-driven cars for wedding schedules",
      "Innova Crysta, Tempo Traveller and bus guest shuttles",
      "Single Hampankatta coordinator for multi-vehicle bookings",
    ],
    href: "/wedding-car-rental-mangalore",
    ctaLabel: "View wedding rentals",
    whatsappText:
      "Hi TSM Travels, I want to enquire about wedding cars and guest pickups in Mangalore.",
    icon: Heart,
  },
];

const SERVICE_ICONS: Record<string, typeof CarFront> = {
  "local-cab": MapPin,
  "airport-taxi": Plane,
  "outstation-taxi": Navigation,
  "innova-cabs": CarFront,
  "sedan-ertiga": Users,
  "tempo-traveller": Bus,
  "mini-bus-bus": BusFront,
  "wedding-cars": Heart,
  "tour-taxi": Compass,
};

export function ServicesList() {
  const reducedMotion = useReducedMotion();
  const tabPillId = useId();
  const [activeIndex, setActiveIndex] = useState(0);
  const [slideDir, setSlideDir] = useState<1 | -1>(1);
  const [showAllMobile, setShowAllMobile] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const activeService = FEATURED_SERVICES[activeIndex];
  const ActiveIcon = activeService.icon;

  function selectMode(idx: number) {
    const next = (idx + FEATURED_SERVICES.length) % FEATURED_SERVICES.length;
    if (next === activeIndex) return;
    setSlideDir(next > activeIndex ? 1 : -1);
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
      id="services"
      aria-labelledby="services-heading"
      className="relative scroll-mt-20 overflow-hidden bg-white py-14 sm:py-20"
    >
      <div className="w-full px-5 sm:px-8 lg:px-14 xl:px-20 2xl:px-28">
        {/* Header Row */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[56ch]">
            <h2
              id="services-heading"
              className="font-heading text-[30px] font-bold leading-[1.12] tracking-[-0.025em] text-navy-950 sm:text-[38px]"
            >
              Taxi and travel services in Mangalore
            </h2>
            <p className="mt-2.5 font-[family-name:var(--font-ibm-plex-sans)] text-[15px] leading-relaxed text-ink-muted sm:text-base">
              Pick the service you need — from Bajpe Airport pickups and daily
              city cabs to wedding cars and 49-seat buses.
            </p>
          </div>

          <a
            href={BUSINESS.telHref}
            onClick={() =>
              trackEvent("call_click", {
                location: "services_header",
                label: BUSINESS.phoneDisplay,
              })
            }
            className="inline-flex min-h-[44px] w-fit shrink-0 items-center gap-2 rounded-full border border-navy-950/16 bg-mist/80 px-4 text-sm font-semibold text-navy-950 transition-colors hover:border-navy-950 hover:bg-navy-950 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-cta"
          >
            <Phone
              strokeWidth={2}
              className="h-4 w-4 text-red-cta"
              aria-hidden="true"
            />
            <span className="tabular-nums">Call {BUSINESS.phoneDisplay}</span>
          </a>
        </div>

        {/* Interactive 5-Service Showcase Container */}
        <div className="mt-7 rounded-[26px] border border-border-subtle/85 bg-mist/65 p-3.5 sm:p-5 lg:p-6">
          {/* 5 Interactive Service Selector Tabs (Swipeable on mobile, 5-column deck on desktop) */}
          <div
            role="tablist"
            aria-label="Featured Mangalore taxi services"
            className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1 lg:mx-0 lg:grid lg:grid-cols-5 lg:gap-2.5 lg:overflow-visible lg:px-0 lg:pb-0"
          >
            {FEATURED_SERVICES.map((service, idx) => {
              const Icon = service.icon;
              const isSelected = idx === activeIndex;

              return (
                <m.button
                  key={service.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => selectMode(idx)}
                  whileTap={reducedMotion ? undefined : { scale: 0.97 }}
                  transition={{ duration: 0.14 }}
                  className={`relative flex min-h-[52px] shrink-0 cursor-pointer items-center gap-2.5 whitespace-nowrap rounded-2xl border px-3.5 py-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-cta lg:min-h-[64px] lg:whitespace-normal ${
                    isSelected
                      ? "border-transparent text-white"
                      : "border-border-subtle bg-white text-navy-950 hover:border-navy-800/35 hover:bg-white/95"
                  }`}
                >
                  {isSelected ? (
                    <m.span
                      layoutId={
                        reducedMotion ? undefined : `service-tab-${tabPillId}`
                      }
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-2xl bg-navy-950 shadow-[0_10px_24px_rgba(1,11,47,0.22)]"
                    />
                  ) : null}

                  <span
                    aria-hidden="true"
                    className={`relative z-10 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors ${
                      isSelected
                        ? "bg-red-cta text-white"
                        : "bg-mist text-navy-950"
                    }`}
                  >
                    <Icon strokeWidth={1.9} className="h-[18px] w-[18px]" />
                  </span>

                  <span className="relative z-10 min-w-0">
                    <span
                      className={`block font-heading text-xs font-bold leading-tight sm:text-[13.5px] ${
                        isSelected ? "text-white" : "text-navy-950"
                      }`}
                    >
                      {service.shortLabel}
                    </span>
                    <span
                      className={`mt-0.5 hidden truncate font-[family-name:var(--font-ibm-plex-sans)] text-[11px] lg:block ${
                        isSelected ? "text-white/72" : "text-ink-muted"
                      }`}
                    >
                      {service.tagline}
                    </span>
                  </span>
                </m.button>
              );
            })}
          </div>

          {/* Swipeable Dark-Navy Spotlight Stage for Active Service */}
          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            role="tabpanel"
            aria-label={activeService.title}
            className="mt-4 overflow-hidden rounded-[22px] bg-navy-950 p-5 text-white shadow-[0_20px_44px_rgba(1,11,47,0.22)] sm:p-6 lg:p-7"
          >
            <AnimatePresence mode="wait" initial={false}>
              <m.div
                key={activeService.id}
                initial={
                  reducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: slideDir > 0 ? 18 : -18 }
                }
                animate={{ opacity: 1, x: 0 }}
                exit={
                  reducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: slideDir > 0 ? -14 : 14 }
                }
                transition={{
                  duration: reducedMotion ? 0.14 : 0.28,
                  ease: EASE,
                }}
                className="grid items-center gap-6 lg:grid-cols-12 lg:gap-8"
              >
                {/* Left Spotlight Info */}
                <div className="lg:col-span-7">
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-brand-red ring-1 ring-white/15"
                    >
                      <ActiveIcon strokeWidth={1.9} className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-heading text-xl font-bold leading-tight text-white sm:text-2xl">
                        {activeService.title}
                      </h3>
                      <p className="mt-0.5 font-[family-name:var(--font-ibm-plex-sans)] text-xs text-white/75 sm:text-[13px]">
                        {activeService.tagline}
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 max-w-[56ch] font-[family-name:var(--font-ibm-plex-sans)] text-sm leading-relaxed text-white/85 sm:text-[15px]">
                    {activeService.description}
                  </p>

                  <div className="mt-5 grid grid-cols-1 gap-2.5 sm:flex sm:flex-wrap sm:items-center">
                    <m.a
                      href={buildWhatsAppUrl(activeService.whatsappText)}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileTap={reducedMotion ? undefined : { scale: 0.97 }}
                      transition={{ duration: 0.14 }}
                      onClick={() =>
                        trackEvent("whatsapp_click", {
                          location: "services_spotlight",
                          label: activeService.title,
                        })
                      }
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-whatsapp px-5 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(15,122,66,0.3)] transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      <WhatsAppIcon className="h-4 w-4 shrink-0" />
                      <span>Ask fare on WhatsApp</span>
                    </m.a>

                    <Link
                      href={activeService.href}
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-white/22 bg-white/[0.08] pl-5 pr-4 text-sm font-semibold text-white transition-colors hover:bg-white/16 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      <span>{activeService.ctaLabel}</span>
                      <ArrowRight
                        strokeWidth={2}
                        className="h-4 w-4 text-brand-red"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>

                {/* Right Spotlight Key Highlights */}
                <div className="rounded-2xl border border-white/12 bg-white/[0.05] p-4 sm:p-5 lg:col-span-5">
                  <p className="font-heading text-xs font-bold text-white/85">
                    What to expect
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {activeService.highlights.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-red-cta text-white"
                        >
                          <Check strokeWidth={2.7} className="h-2.5 w-2.5" />
                        </span>
                        <span className="font-[family-name:var(--font-ibm-plex-sans)] text-xs leading-relaxed text-white/88 sm:text-[13.5px]">
                          {point}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </m.div>
            </AnimatePresence>

            {/* Mobile swipe progress dots */}
            <div className="mt-4 flex items-center justify-center gap-1.5 lg:hidden">
              {FEATURED_SERVICES.map((service, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={service.id}
                    type="button"
                    aria-label={`Show ${service.shortLabel}`}
                    aria-pressed={isSelected}
                    onClick={() => selectMode(idx)}
                    className="inline-flex h-6 cursor-pointer items-center px-0.5 focus-visible:outline-2 focus-visible:outline-white"
                  >
                    <span
                      className={`block h-1.5 rounded-full transition-all duration-300 ${
                        isSelected
                          ? "w-6 bg-brand-red"
                          : "w-1.5 bg-white/30"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Complete 9-Service Architectural Directory (3x3 on desktop, collapsible cleanly on mobile) */}
        <div className="mt-10">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h3 className="font-heading text-lg font-bold text-navy-950 sm:text-xl">
              All Mangalore taxi &amp; travel services
            </h3>
            <span className="rounded-full bg-mist px-3 py-1 text-xs font-semibold tabular-nums text-navy-800">
              {SERVICES.length} services
            </span>
          </div>

          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
            {SERVICES.map((service, index) => {
              const Icon = SERVICE_ICONS[service.id] ?? CarFront;
              const hiddenOnMobile = !showAllMobile && index >= 4;

              return (
                <li
                  key={service.id}
                  className={hiddenOnMobile ? "hidden sm:block" : "block"}
                >
                  <Link
                    href={service.href}
                    className="group flex h-full flex-col justify-between rounded-2xl border border-border-subtle/90 bg-white p-4 shadow-[var(--shadow-card)] transition-[transform,box-shadow,border-color] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-cta [@media(hover:hover)]:hover:-translate-y-0.5 [@media(hover:hover)]:hover:border-navy-800/35 [@media(hover:hover)]:hover:shadow-[var(--shadow-card-hover)]"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <span
                          aria-hidden="true"
                          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-mist text-navy-950 transition-colors duration-200 [@media(hover:hover)]:group-hover:bg-navy-950 [@media(hover:hover)]:group-hover:text-white"
                        >
                          <Icon strokeWidth={1.85} className="h-[18px] w-[18px]" />
                        </span>

                        <span className="inline-flex items-center gap-1 rounded-full bg-mist px-2.5 py-1 text-[11px] font-semibold text-navy-950 transition-colors [@media(hover:hover)]:group-hover:bg-red-cta [@media(hover:hover)]:group-hover:text-white">
                          <span>{service.linkLabel}</span>
                          <ChevronRight
                            strokeWidth={2.2}
                            className="h-3 w-3 transition-transform duration-150 [@media(hover:hover)]:group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </span>
                      </div>

                      <h4 className="mt-3 font-heading text-base font-bold leading-snug text-navy-950 group-hover:text-navy-800">
                        {service.name}
                      </h4>
                      <p className="mt-1 font-[family-name:var(--font-ibm-plex-sans)] text-xs leading-relaxed text-ink-muted sm:text-[13px]">
                        {service.summary}
                      </p>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Mobile expand/collapse toggle so mobile never feels like a long wall of cards */}
          <div className="mt-4 flex justify-center sm:hidden">
            <m.button
              type="button"
              onClick={() => setShowAllMobile((prev) => !prev)}
              aria-expanded={showAllMobile}
              whileTap={reducedMotion ? undefined : { scale: 0.97 }}
              transition={{ duration: 0.14 }}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-navy-950/18 bg-mist/80 px-5 text-sm font-semibold text-navy-950 transition-colors active:bg-mist focus-visible:outline-2 focus-visible:outline-red-cta"
            >
              <span>
                {showAllMobile
                  ? "Show fewer services"
                  : `Show all ${SERVICES.length} services`}
              </span>
              <ChevronDown
                strokeWidth={2}
                aria-hidden="true"
                className={`h-4 w-4 text-red-cta transition-transform duration-200 ${
                  showAllMobile ? "rotate-180" : ""
                }`}
              />
            </m.button>
          </div>
        </div>
      </div>
    </section>
  );
}
