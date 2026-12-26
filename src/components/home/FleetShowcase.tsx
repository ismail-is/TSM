"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, m } from "motion/react";
import {
  ArrowRight,
  Bus,
  BusFront,
  CarFront,
  ChevronLeft,
  ChevronRight,
  Clock,
  LayoutGrid,
  Phone,
  Snowflake,
  UserCheck,
  Users,
} from "lucide-react";
import { BUSINESS, buildWhatsAppUrl } from "@/data/business";
import {
  FLEET,
  FLEET_FILTER_OPTIONS,
  type FleetVehicle,
  type GroupSizeFilter,
} from "@/data/fleet";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { trackEvent } from "@/lib/analytics";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

const EASE = [0.16, 1, 0.3, 1] as const;

const FILTER_ICONS: Record<GroupSizeFilter, typeof CarFront> = {
  all: LayoutGrid,
  "1-4": CarFront,
  "5-7": Users,
  "8-22": Bus,
  "23+": BusFront,
};

const VEHICLE_META: Record<
  string,
  { tag: string; photoPos: string; luggageNote: string }
> = {
  sedan: {
    tag: "Airport & city",
    photoPos: "object-center",
    luggageNote: "Ideal for 1–3 guests",
  },
  ertiga: {
    tag: "Family MPV",
    photoPos: "object-center",
    luggageNote: "Foldable boot space",
  },
  "innova-crysta": {
    tag: "Highway comfort",
    photoPos: "object-center",
    luggageNote: "Ghats & long drives",
  },
  "tempo-traveller": {
    tag: "Group tours",
    photoPos: "object-[center_64%]",
    luggageNote: "Pushback group seating",
  },
  "mini-bus": {
    tag: "Events & shuttles",
    photoPos: "object-[center_66%]",
    luggageNote: "Medium group travel",
  },
  bus: {
    tag: "Large groups",
    photoPos: "object-[center_62%]",
    luggageNote: "25, 33 & 49 seat coaches",
  },
};

function VehicleCardContent({
  vehicle,
  reducedMotion,
  isHighlighted = false,
}: {
  vehicle: FleetVehicle;
  reducedMotion: boolean;
  isHighlighted?: boolean;
}) {
  const meta = VEHICLE_META[vehicle.id] ?? {
    tag: "Mangalore fleet",
    photoPos: "object-center",
    luggageNote: "Driver included",
  };
  const waUrl = buildWhatsAppUrl(
    `Hi TSM Travels, I want to ask the fare for ${vehicle.name} (${vehicle.seatsLabel}) in Mangalore.`
  );
  const hasDetailPage =
    Boolean(vehicle.detailHref) && vehicle.detailHref !== "/fleet";

  return (
    <div
      className={`group flex h-full flex-col overflow-hidden rounded-[24px] border bg-white transition-[transform,box-shadow,border-color] duration-250 ${
        isHighlighted
          ? "border-navy-800/30 shadow-[0_20px_42px_rgba(1,11,47,0.14)]"
          : "border-border-subtle/85 shadow-[var(--shadow-card)] [@media(hover:hover)]:hover:-translate-y-1 [@media(hover:hover)]:hover:border-navy-800/30 [@media(hover:hover)]:hover:shadow-[var(--shadow-card-hover)]"
      }`}
    >
      {/* Inset Rounded Photo Stage */}
      <div className="p-2.5 pb-0">
        <div className="relative aspect-[16/10.5] w-full overflow-hidden rounded-[18px] bg-navy-950">
          {vehicle.imageSrc ? (
            <Image
              src={vehicle.imageSrc}
              alt={vehicle.imageAlt}
              fill
              sizes="(max-width: 640px) 84vw, (max-width: 1024px) 46vw, 400px"
              className={`object-cover ${meta.photoPos} transition-transform duration-500 ease-out ${
                !reducedMotion ? "[@media(hover:hover)]:group-hover:scale-[1.06]" : ""
              }`}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-mist text-xs font-medium text-ink-muted">
              {vehicle.name} photo placeholder
            </div>
          )}

          {/* Subtle bottom scrim so overlaid badges stay razor sharp */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-navy-950/88 via-navy-950/32 to-transparent"
          />

          {/* Top-left crisp Seats pill */}
          <span className="pointer-events-none absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-navy-950/85 px-3 py-1 text-xs font-semibold tabular-nums text-white shadow-xs backdrop-blur-sm">
            <Users
              strokeWidth={2}
              className="h-3.5 w-3.5 text-brand-red"
              aria-hidden="true"
            />
            <span>{vehicle.seatsLabel}</span>
          </span>

          {/* Bottom-left subtle use tag */}
          <span className="pointer-events-none absolute bottom-3 left-3 inline-flex rounded-full border border-white/18 bg-navy-950/70 px-2.5 py-0.5 text-[11px] font-medium text-white/95 backdrop-blur-sm">
            {meta.tag}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-4 pt-3.5 sm:p-5 sm:pt-4">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="font-heading text-lg font-bold tracking-[-0.015em] text-navy-950 sm:text-[20px]">
            {vehicle.name}
          </h3>
          <span className="shrink-0 font-[family-name:var(--font-ibm-plex-sans)] text-[11px] font-medium text-ink-muted">
            {meta.luggageNote}
          </span>
        </div>

        <p className="mt-1.5 flex-1 font-[family-name:var(--font-ibm-plex-sans)] text-[13.5px] leading-relaxed text-ink-muted sm:text-sm">
          {vehicle.bestUse}
        </p>

        {/* Factual vehicle attributes (zero invented prices or ratings) */}
        <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center gap-1 rounded-lg bg-mist px-2.5 py-1 text-[11px] font-medium text-navy-950">
            <Snowflake
              strokeWidth={2}
              className="h-3 w-3 text-navy-800"
              aria-hidden="true"
            />
            <span>AC</span>
          </span>
          <span className="inline-flex items-center gap-1 rounded-lg bg-mist px-2.5 py-1 text-[11px] font-medium text-navy-950">
            <UserCheck
              strokeWidth={2}
              className="h-3 w-3 text-navy-800"
              aria-hidden="true"
            />
            <span>Local driver</span>
          </span>
          <span className="inline-flex items-center gap-1 rounded-lg bg-mist px-2.5 py-1 text-[11px] font-medium text-navy-950">
            <Clock
              strokeWidth={2}
              className="h-3 w-3 text-red-cta"
              aria-hidden="true"
            />
            <span>24/7</span>
          </span>
        </div>

        {/* Action Row */}
        <div className="mt-4 flex items-center gap-2 border-t border-border-subtle/80 pt-3.5">
          <m.a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileTap={reducedMotion ? undefined : { scale: 0.97 }}
            transition={{ duration: 0.14 }}
            onClick={() =>
              trackEvent("whatsapp_click", {
                location: "fleet_card",
                vehicle: vehicle.name,
              })
            }
            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-whatsapp px-4 text-sm font-semibold text-white shadow-[0_6px_16px_rgba(15,122,66,0.22)] transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-950"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span>Ask fare</span>
          </m.a>

          {hasDetailPage && vehicle.detailHref ? (
            <Link
              href={vehicle.detailHref}
              className="inline-flex min-h-[44px] items-center justify-center gap-1 rounded-xl border border-border-subtle bg-white px-3.5 text-sm font-semibold text-navy-950 transition-colors hover:border-navy-800 hover:bg-mist focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-cta"
            >
              <span>Details</span>
              <ArrowRight
                strokeWidth={2}
                className="h-3.5 w-3.5 text-red-cta"
                aria-hidden="true"
              />
            </Link>
          ) : (
            <a
              href={BUSINESS.telHref}
              aria-label={`Call TSM Travels to book ${vehicle.name}`}
              onClick={() =>
                trackEvent("call_click", {
                  location: "fleet_card",
                  vehicle: vehicle.name,
                })
              }
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-border-subtle bg-white px-3.5 text-sm font-semibold text-navy-950 transition-colors hover:border-red-cta hover:bg-mist focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-cta"
            >
              <Phone
                strokeWidth={2}
                className="h-3.5 w-3.5 text-red-cta"
                aria-hidden="true"
              />
              <span>Call</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export function FleetShowcase() {
  const reducedMotion = useReducedMotion();
  const filterId = useId();
  const [selectedGroup, setSelectedGroup] = useState<GroupSizeFilter>("all");
  const [mobileActiveIdx, setMobileActiveIdx] = useState(0);

  const scrollerRef = useRef<HTMLDivElement>(null);
  const mobileCardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const scrollRafRef = useRef<number | null>(null);
  const programmaticTimerRef = useRef<number | null>(null);
  const isProgrammaticScrollRef = useRef(false);

  const visibleVehicles =
    selectedGroup === "all"
      ? FLEET
      : FLEET.filter((v) => v.groupBucket === selectedGroup);

  const countForFilter = (value: GroupSizeFilter) =>
    value === "all"
      ? FLEET.length
      : FLEET.filter((v) => v.groupBucket === value).length;

  // Reset mobile scroll position whenever the group filter changes.
  useEffect(() => {
    setMobileActiveIdx(0);
    if (scrollerRef.current) {
      scrollerRef.current.scrollTo({ left: 0, behavior: "auto" });
    }
  }, [selectedGroup]);

  useEffect(() => {
    return () => {
      if (scrollRafRef.current !== null) {
        window.cancelAnimationFrame(scrollRafRef.current);
      }
      if (programmaticTimerRef.current !== null) {
        window.clearTimeout(programmaticTimerRef.current);
      }
    };
  }, []);

  const handleMobileScroll = useCallback(() => {
    if (isProgrammaticScrollRef.current) return;
    if (scrollRafRef.current !== null) return;
    scrollRafRef.current = window.requestAnimationFrame(() => {
      scrollRafRef.current = null;
      const scroller = scrollerRef.current;
      if (!scroller) return;

      const scrollerRect = scroller.getBoundingClientRect();
      const centerX = scrollerRect.left + scrollerRect.width / 2;
      let closestIdx = 0;
      let closestDist = Number.POSITIVE_INFINITY;

      mobileCardRefs.current.forEach((el, idx) => {
        if (!el || idx >= visibleVehicles.length) return;
        const rect = el.getBoundingClientRect();
        const cardCenter = rect.left + rect.width / 2;
        const dist = Math.abs(centerX - cardCenter);
        if (dist < closestDist) {
          closestDist = dist;
          closestIdx = idx;
        }
      });

      setMobileActiveIdx(closestIdx);
    });
  }, [visibleVehicles.length]);

  function scrollToMobileVehicle(index: number) {
    if (visibleVehicles.length === 0) return;
    const target =
      (index + visibleVehicles.length) % visibleVehicles.length;
    setMobileActiveIdx(target);

    const scroller = scrollerRef.current;
    const card = mobileCardRefs.current[target];
    if (!scroller || !card) return;

    const scrollerRect = scroller.getBoundingClientRect();
    const cardRect = card.getBoundingClientRect();
    const targetLeft =
      scroller.scrollLeft +
      (cardRect.left - scrollerRect.left) -
      (scrollerRect.width - cardRect.width) / 2;

    isProgrammaticScrollRef.current = true;
    if (programmaticTimerRef.current !== null) {
      window.clearTimeout(programmaticTimerRef.current);
    }
    programmaticTimerRef.current = window.setTimeout(() => {
      isProgrammaticScrollRef.current = false;
    }, 450);

    scroller.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: reducedMotion ? "auto" : "smooth",
    });
  }

  return (
    <section
      id="fleet"
      aria-labelledby="fleet-heading"
      className="tsm-bg-grid relative scroll-mt-20 overflow-hidden border-y border-border-subtle bg-mist py-14 sm:py-20"
    >
      <div className="w-full px-5 sm:px-8 lg:px-14 xl:px-20 2xl:px-28">
        {/* Header Row: Left Title + Right All-Fleet Link */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[56ch]">
            <h2
              id="fleet-heading"
              className="font-heading text-[30px] font-bold leading-[1.12] tracking-[-0.025em] text-navy-950 sm:text-[38px]"
            >
              Vehicles by group size
            </h2>
            <p className="mt-2.5 font-[family-name:var(--font-ibm-plex-sans)] text-[15px] leading-relaxed text-ink-muted sm:text-base">
              Pick your passenger count to match the right car, Innova Crysta,
              Tempo Traveller or bus — all with an experienced local driver.
            </p>
          </div>

          <Link
            href="/fleet"
            className="inline-flex min-h-[44px] w-fit shrink-0 items-center gap-2 rounded-full border border-navy-950/16 bg-white px-5 text-sm font-semibold text-navy-950 shadow-xs transition-colors hover:border-navy-950 hover:bg-navy-950 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-cta"
          >
            <span>Explore full fleet</span>
            <ArrowRight strokeWidth={2} className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Modern Tactile Gliding Pill Filter Dock */}
        <div className="mt-7">
          <div
            role="group"
            aria-label="Filter fleet by group size"
            className="no-scrollbar -mx-5 flex items-center gap-1.5 overflow-x-auto px-5 pb-1 sm:mx-0 sm:inline-flex sm:flex-wrap sm:overflow-visible sm:rounded-2xl sm:border sm:border-border-subtle sm:bg-white sm:p-1.5 sm:shadow-[var(--shadow-card)]"
          >
            {FLEET_FILTER_OPTIONS.map((option) => {
              const Icon = FILTER_ICONS[option.value];
              const active = selectedGroup === option.value;
              const count = countForFilter(option.value);

              return (
                <m.button
                  key={option.value}
                  type="button"
                  onClick={() => setSelectedGroup(option.value)}
                  aria-pressed={active}
                  whileTap={reducedMotion ? undefined : { scale: 0.97 }}
                  transition={{ duration: 0.14 }}
                  className={`relative inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-xl px-3.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-cta ${
                    active
                      ? "text-white"
                      : "border border-border-subtle bg-white text-ink-muted hover:text-navy-950 sm:border-transparent sm:bg-transparent sm:hover:bg-mist"
                  }`}
                >
                  {active ? (
                    <m.span
                      layoutId={
                        reducedMotion ? undefined : `fleet-pill-${filterId}`
                      }
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-xl bg-navy-950 shadow-[0_8px_18px_rgba(1,11,47,0.22)]"
                    />
                  ) : null}

                  <Icon
                    strokeWidth={active ? 2 : 1.75}
                    className={`relative z-10 h-4 w-4 shrink-0 ${
                      active ? "text-brand-red" : "text-navy-800"
                    }`}
                    aria-hidden="true"
                  />
                  <span className="relative z-10">{option.label}</span>
                  <span
                    className={`relative z-10 inline-flex h-5 min-w-[20px] items-center justify-center rounded-full px-1.5 text-[11px] font-bold tabular-nums ${
                      active
                        ? "bg-white/15 text-white"
                        : "bg-mist text-navy-800"
                    }`}
                  >
                    {count}
                  </span>
                </m.button>
              );
            })}
          </div>
        </div>

        {/* MOBILE (< sm): Smooth Swipeable Snap Vehicle Deck + Scroll-Synced Focus + Controls */}
        <div className="mt-6 sm:hidden">
          {visibleVehicles.length === 1 ? (
            <m.div
              key={visibleVehicles[0].id}
              initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reducedMotion ? 0.14 : 0.28, ease: EASE }}
              className="mx-auto w-full max-w-[360px]"
            >
              <VehicleCardContent
                vehicle={visibleVehicles[0]}
                reducedMotion={reducedMotion}
                isHighlighted
              />
            </m.div>
          ) : (
            <>
              <div
                ref={scrollerRef}
                onScroll={handleMobileScroll}
                role="region"
                aria-label="Swipeable Mangalore vehicles"
                className="no-scrollbar relative -mx-5 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-[8vw] pb-3 pt-1"
              >
                {visibleVehicles.map((vehicle, idx) => {
                  const isActive = idx === mobileActiveIdx;
                  return (
                    <div
                      key={vehicle.id}
                      ref={(el) => {
                        mobileCardRefs.current[idx] = el;
                      }}
                      className="w-[82vw] max-w-[320px] shrink-0 snap-center"
                    >
                      <m.div
                        animate={
                          reducedMotion
                            ? { opacity: 1 }
                            : {
                                scale: isActive ? 1 : 0.94,
                                opacity: isActive ? 1 : 0.82,
                                y: isActive ? 0 : 4,
                              }
                        }
                        transition={{
                          type: "spring",
                          stiffness: 320,
                          damping: 28,
                        }}
                        className="h-full"
                      >
                        <VehicleCardContent
                          vehicle={vehicle}
                          reducedMotion={reducedMotion}
                          isHighlighted={isActive}
                        />
                      </m.div>
                    </div>
                  );
                })}
              </div>

              {/* Mobile Animated Pagination Pills + Prev/Next Steppers */}
              <div className="mt-2.5 flex items-center justify-between gap-3">
                <div
                  role="tablist"
                  aria-label="Select vehicle card"
                  className="flex items-center gap-1.5"
                >
                  {visibleVehicles.map((vehicle, idx) => {
                    const isActive = idx === mobileActiveIdx;
                    return (
                      <button
                        key={vehicle.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={`Show ${vehicle.name}`}
                        onClick={() => scrollToMobileVehicle(idx)}
                        className="inline-flex h-9 cursor-pointer touch-manipulation items-center px-1 focus-visible:outline-2 focus-visible:outline-red-cta"
                      >
                        <span
                          className={`block h-2 rounded-full transition-all duration-300 ease-out ${
                            isActive
                              ? "w-7 bg-red-cta"
                              : "w-2 bg-navy-950/20 hover:bg-navy-950/40"
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous vehicle"
                    onClick={() => scrollToMobileVehicle(mobileActiveIdx - 1)}
                    className="inline-flex h-10 w-10 cursor-pointer touch-manipulation items-center justify-center rounded-full border border-border-subtle bg-white text-navy-950 shadow-xs transition-colors active:bg-mist focus-visible:outline-2 focus-visible:outline-red-cta"
                  >
                    <ChevronLeft strokeWidth={2} className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next vehicle"
                    onClick={() => scrollToMobileVehicle(mobileActiveIdx + 1)}
                    className="inline-flex h-10 w-10 cursor-pointer touch-manipulation items-center justify-center rounded-full bg-navy-950 text-white shadow-xs transition-colors active:bg-navy-800 focus-visible:outline-2 focus-visible:outline-red-cta"
                  >
                    <ChevronRight strokeWidth={2} className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </>
          )}
        </div>

        {/* TABLET & DESKTOP (sm+): Smooth Layout-Animated Grid */}
        <m.div
          layout={!reducedMotion}
          className="mt-8 hidden gap-5 sm:grid sm:grid-cols-2 lg:grid-cols-3 lg:gap-6"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {visibleVehicles.map((vehicle, idx) => (
              <m.article
                key={vehicle.id}
                layout={!reducedMotion}
                initial={
                  reducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.96, y: 12 }
                }
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={
                  reducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.96, y: 6 }
                }
                transition={{
                  duration: reducedMotion ? 0.15 : 0.32,
                  delay: reducedMotion ? 0 : Math.min(idx * 0.04, 0.16),
                  ease: EASE,
                }}
              >
                <VehicleCardContent
                  vehicle={vehicle}
                  reducedMotion={reducedMotion}
                />
              </m.article>
            ))}
          </AnimatePresence>
        </m.div>

        {/* Bottom Group-Size Recommendation Strip */}
        <div className="mt-8 flex flex-col justify-between gap-4 rounded-[22px] bg-navy-950 p-5 text-white shadow-[0_18px_40px_rgba(1,11,47,0.16)] sm:flex-row sm:items-center sm:p-6">
          <div className="max-w-[54ch]">
            <p className="font-heading text-base font-bold text-white sm:text-lg">
              Not sure which vehicle fits your bags and group?
            </p>
            <p className="mt-1 font-[family-name:var(--font-ibm-plex-sans)] text-xs leading-relaxed text-white/80 sm:text-sm">
              Share your passenger count and suitcases with our Hampankatta
              desk and we will recommend the most comfortable option.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:flex sm:shrink-0 sm:items-center">
            <a
              href={BUSINESS.telHref}
              onClick={() =>
                trackEvent("call_click", {
                  location: "fleet_helper_bar",
                  label: BUSINESS.phoneDisplay,
                })
              }
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-red-cta px-4 text-sm font-semibold text-white transition-colors hover:bg-brand-red focus-visible:outline-2 focus-visible:outline-white sm:px-5"
            >
              <Phone strokeWidth={2} className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Call desk</span>
            </a>

            <a
              href={buildWhatsAppUrl(
                "Hi TSM Travels, please suggest the right vehicle for our group size and luggage in Mangalore."
              )}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("whatsapp_click", {
                  location: "fleet_helper_bar",
                  label: "Suggest vehicle",
                })
              }
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-whatsapp px-4 text-sm font-semibold text-white transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-white sm:px-5"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
