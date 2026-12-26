"use client";

import { useEffect, useId, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, m } from "motion/react";
import {
  ArrowRight,
  ChevronDown,
  ChevronRight,
  Navigation,
  Phone,
} from "lucide-react";
import { BUSINESS, buildWhatsAppUrl } from "@/data/business";
import { POPULAR_ROUTES, type PopularRoute } from "@/data/routes";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { trackEvent } from "@/lib/analytics";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

const EASE = [0.16, 1, 0.3, 1] as const;

type RouteFilter = "all" | "nearby" | "long";
type TripMode = "One-way" | "Round trip";

const ROUTE_FILTERS: { value: RouteFilter; label: string }[] = [
  { value: "all", label: "All routes" },
  { value: "nearby", label: "Nearby (≤ 120 km)" },
  { value: "long", label: "Highway (120+ km)" },
];

const QUICK_VEHICLES = [
  "Sedan",
  "Ertiga",
  "Innova Crysta",
  "Tempo Traveller",
] as const;

type QuickVehicle = (typeof QUICK_VEHICLES)[number];

const MAX_KM = Math.max(...POPULAR_ROUTES.map((r) => r.approxKm));

function buildRouteWhatsAppUrl(
  route: PopularRoute,
  tripMode: TripMode,
  vehicle: QuickVehicle
): string {
  const lines = [
    `Hi TSM Travels, please share the fare for this route:`,
    `From: Mangalore`,
    `To: ${route.destination} (approx. ${route.approxKm} km)`,
    `Trip: ${tripMode}`,
    `Vehicle: ${vehicle}`,
  ];
  return buildWhatsAppUrl(lines.join("\n"));
}

function getScalePercent(approxKm: number): number {
  return Math.max(10, Math.round((approxKm / MAX_KM) * 100));
}

export function RouteBoard() {
  const reducedMotion = useReducedMotion();
  const filterPillId = useId();
  const modePillId = useId();
  const cardModeId = useId();

  const [filter, setFilter] = useState<RouteFilter>("all");
  const [tripMode, setTripMode] = useState<TripMode>("One-way");
  const [vehicle, setVehicle] = useState<QuickVehicle>("Innova Crysta");
  const [activeId, setActiveId] = useState<string>(POPULAR_ROUTES[0].id);
  const [mobileExpandedId, setMobileExpandedId] = useState<string | null>(
    POPULAR_ROUTES[0].id
  );

  const visibleRoutes = useMemo(() => {
    return POPULAR_ROUTES.filter((route) => {
      if (filter === "nearby") return route.approxKm <= 120;
      if (filter === "long") return route.approxKm > 120;
      return true;
    });
  }, [filter]);

  const countFor = (value: RouteFilter) => {
    if (value === "nearby") {
      return POPULAR_ROUTES.filter((r) => r.approxKm <= 120).length;
    }
    if (value === "long") {
      return POPULAR_ROUTES.filter((r) => r.approxKm > 120).length;
    }
    return POPULAR_ROUTES.length;
  };

  // Keep active selection aligned with the filtered list.
  useEffect(() => {
    if (!visibleRoutes.some((r) => r.id === activeId) && visibleRoutes[0]) {
      setActiveId(visibleRoutes[0].id);
    }
    if (
      mobileExpandedId &&
      !visibleRoutes.some((r) => r.id === mobileExpandedId)
    ) {
      setMobileExpandedId(visibleRoutes[0]?.id ?? null);
    }
  }, [filter, activeId, mobileExpandedId, visibleRoutes]);

  const activeRoute =
    visibleRoutes.find((r) => r.id === activeId) ??
    visibleRoutes[0] ??
    POPULAR_ROUTES[0];

  const activeScalePct = getScalePercent(activeRoute.approxKm);
  const activeWaUrl = buildRouteWhatsAppUrl(activeRoute, tripMode, vehicle);

  function handleSelectDesktop(route: PopularRoute) {
    setActiveId(route.id);
  }

  function handleToggleMobile(route: PopularRoute) {
    setActiveId(route.id);
    setMobileExpandedId((prev) => (prev === route.id ? null : route.id));
  }

  return (
    <section
      id="routes"
      aria-labelledby="routes-heading"
      className="relative scroll-mt-20 border-t border-border-subtle bg-white py-14 sm:py-20"
    >
      <div className="w-full px-5 sm:px-8 lg:px-14 xl:px-20 2xl:px-28">
        {/* Header Row */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[58ch]">
            <h2
              id="routes-heading"
              className="font-heading text-[30px] font-bold leading-[1.12] tracking-[-0.025em] text-navy-950 sm:text-[38px]"
            >
              Popular routes from Mangalore
            </h2>
            <p className="mt-2.5 font-[family-name:var(--font-ibm-plex-sans)] text-[15px] leading-relaxed text-ink-muted sm:text-base">
              One-way drops, same-day temple returns and multi-day outstation
              trips. Select any destination to preview the route and ask the
              fare on WhatsApp.
            </p>
          </div>

          <Link
            href="/outstation-taxi-mangalore"
            className="inline-flex min-h-[44px] w-fit shrink-0 items-center gap-1.5 rounded-full border border-navy-950/16 bg-white px-4 text-sm font-semibold text-navy-950 transition-colors hover:border-navy-950 hover:bg-navy-950 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-cta"
          >
            <span>All outstation details</span>
            <ChevronRight strokeWidth={2} className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Filter & Trip Mode Toolbar */}
        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          {/* Distance Filters with gliding navy pill */}
          <div
            role="group"
            aria-label="Filter outstation routes by distance"
            className="no-scrollbar -mx-5 flex items-center gap-1.5 overflow-x-auto px-5 pb-0.5 sm:mx-0 sm:inline-flex sm:w-fit sm:overflow-visible sm:rounded-2xl sm:border sm:border-border-subtle sm:bg-mist/70 sm:p-1.5"
          >
            {ROUTE_FILTERS.map((item) => {
              const active = filter === item.value;
              return (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => setFilter(item.value)}
                  aria-pressed={active}
                  className={`relative inline-flex min-h-[42px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-xl px-3.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-cta sm:text-[13px] ${
                    active
                      ? "text-white"
                      : "border border-border-subtle bg-mist/60 text-ink-muted hover:text-navy-950 sm:border-transparent sm:bg-transparent sm:hover:bg-white/80"
                  }`}
                >
                  {active ? (
                    <m.span
                      layoutId={
                        reducedMotion ? undefined : `route-filter-${filterPillId}`
                      }
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-xl bg-navy-950 shadow-[0_6px_16px_rgba(1,11,47,0.2)]"
                      aria-hidden="true"
                    />
                  ) : null}
                  <span className="relative z-10">{item.label}</span>
                  <span
                    className={`relative z-10 inline-flex h-5 min-w-[20px] items-center justify-center rounded-full px-1.5 text-[11px] font-bold tabular-nums ${
                      active
                        ? "bg-white/15 text-white"
                        : "bg-white text-navy-800 sm:bg-white/90"
                    }`}
                  >
                    {countFor(item.value)}
                  </span>
                </button>
              );
            })}
          </div>

          {/* One-way / Round trip global toggle */}
          <div
            role="group"
            aria-label="Select trip type"
            className="inline-flex w-fit items-center rounded-xl border border-border-subtle bg-mist/75 p-1"
          >
            {(["One-way", "Round trip"] as const).map((mode) => {
              const selected = tripMode === mode;
              return (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setTripMode(mode)}
                  aria-pressed={selected}
                  className={`relative inline-flex min-h-[36px] cursor-pointer items-center rounded-lg px-3.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-cta ${
                    selected
                      ? "text-navy-950"
                      : "text-ink-muted hover:text-navy-950"
                  }`}
                >
                  {selected ? (
                    <m.span
                      layoutId={
                        reducedMotion ? undefined : `trip-mode-${modePillId}`
                      }
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-lg bg-white shadow-xs ring-1 ring-border-subtle"
                      aria-hidden="true"
                    />
                  ) : null}
                  <span className="relative z-10">{mode}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Split Highway Board */}
        <div className="mt-6 grid items-start gap-6 lg:grid-cols-12 xl:gap-8">
          {/* Left Column (7/8 cols): Highway Distance Board */}
          <div className="min-w-0 overflow-hidden rounded-[22px] border border-border-subtle bg-white shadow-[var(--shadow-card)] lg:col-span-7 xl:col-span-8">
            {/* Dark Navy Board Header */}
            <div className="flex items-center justify-between gap-4 border-b-[3px] border-brand-red bg-navy-950 px-4 py-3.5 text-white sm:px-6">
              <div className="flex items-center gap-2.5">
                <Navigation
                  strokeWidth={2}
                  className="h-4 w-4 shrink-0 text-brand-red"
                  aria-hidden="true"
                />
                <span className="font-heading text-sm font-bold text-white sm:text-base">
                  Departing Mangalore
                </span>
              </div>
              <span className="font-[family-name:var(--font-ibm-plex-sans)] text-[11px] font-medium text-white/78 sm:text-xs">
                Approx. road distance
              </span>
            </div>

            {/* Routes List */}
            <m.ul
              layout={!reducedMotion}
              className="divide-y divide-border-subtle/85"
            >
              <AnimatePresence initial={false} mode="popLayout">
                {visibleRoutes.map((route, idx) => {
                  const isActiveDesktop = route.id === activeRoute.id;
                  const isOpenMobile = mobileExpandedId === route.id;
                  const scalePct = getScalePercent(route.approxKm);
                  const rowWaUrl = buildRouteWhatsAppUrl(
                    route,
                    tripMode,
                    vehicle
                  );

                  return (
                    <m.li
                      key={route.id}
                      layout={!reducedMotion}
                      initial={
                        reducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{
                        duration: reducedMotion ? 0.14 : 0.24,
                        delay: reducedMotion ? 0 : Math.min(idx * 0.02, 0.12),
                        ease: EASE,
                      }}
                      className={`relative transition-colors ${
                        isActiveDesktop ? "lg:bg-mist/85" : "bg-white"
                      }`}
                    >
                      {/* Desktop active left accent bar */}
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-y-0 left-0 hidden w-[3.5px] bg-red-cta transition-opacity duration-150 lg:block ${
                          isActiveDesktop ? "opacity-100" : "opacity-0"
                        }`}
                      />

                      {/* DESKTOP ROW (lg+): Hover/click updates sticky preview panel */}
                      <div
                        onMouseEnter={() => handleSelectDesktop(route)}
                        className="hidden items-center gap-4 px-6 py-3.5 lg:grid lg:grid-cols-[minmax(190px,1.25fr)_minmax(110px,1fr)_88px_auto]"
                      >
                        <button
                          type="button"
                          onClick={() => handleSelectDesktop(route)}
                          onFocus={() => handleSelectDesktop(route)}
                          aria-pressed={isActiveDesktop}
                          className="min-w-0 cursor-pointer text-left focus-visible:rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-cta"
                        >
                          <span
                            className={`block font-heading text-[17px] font-bold leading-snug transition-colors ${
                              isActiveDesktop
                                ? "text-navy-950"
                                : "text-ink"
                            }`}
                          >
                            {route.destination}
                          </span>
                          <span className="mt-0.5 block truncate font-[family-name:var(--font-ibm-plex-sans)] text-xs text-ink-muted">
                            {route.note}
                          </span>
                        </button>

                        {/* Proportional highway scale bar from Mangalore */}
                        <div
                          aria-hidden="true"
                          className="flex items-center gap-2"
                        >
                          <span className="h-2 w-2 shrink-0 rounded-full bg-navy-950/35" />
                          <div className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-navy-950/10">
                            <m.span
                              initial={false}
                              animate={{
                                scaleX: scalePct / 100,
                              }}
                              transition={{
                                duration: reducedMotion ? 0.12 : 0.36,
                                ease: EASE,
                              }}
                              className={`block h-full w-full origin-left rounded-full transition-colors duration-200 ${
                                isActiveDesktop
                                  ? "bg-red-cta"
                                  : "bg-navy-800/45"
                              }`}
                            />
                          </div>
                        </div>

                        {/* Distance readout */}
                        <div className="text-right">
                          <span
                            className={`inline-flex rounded-full px-2.5 py-1 font-heading text-xs font-bold tabular-nums transition-colors ${
                              isActiveDesktop
                                ? "bg-navy-950 text-white"
                                : "bg-mist text-navy-950"
                            }`}
                          >
                            {route.approxKm} km
                          </span>
                        </div>

                        {/* Quick row actions */}
                        <div className="flex items-center justify-end gap-1.5">
                          {route.routeHref ? (
                            <Link
                              href={route.routeHref}
                              className="inline-flex min-h-[38px] items-center gap-0.5 rounded-lg px-2.5 text-xs font-semibold text-navy-800 transition-colors hover:bg-white hover:text-navy-950 focus-visible:outline-2 focus-visible:outline-red-cta"
                            >
                              <span>Guide</span>
                              <ChevronRight
                                strokeWidth={2}
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                            </Link>
                          ) : null}

                          <a
                            href={rowWaUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Ask fare on WhatsApp for Mangalore to ${route.destination}`}
                            onClick={() =>
                              trackEvent("whatsapp_click", {
                                location: "route_board_row",
                                label: route.destination,
                                trip_type: tripMode,
                                vehicle,
                              })
                            }
                            className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-3 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-950 ${
                              isActiveDesktop
                                ? "bg-whatsapp text-white hover:opacity-95"
                                : "border border-whatsapp/25 bg-whatsapp/8 text-whatsapp hover:bg-whatsapp hover:text-white"
                            }`}
                          >
                            <WhatsAppIcon className="h-3.5 w-3.5 shrink-0" />
                            <span>Fare</span>
                          </a>
                        </div>
                      </div>

                      {/* MOBILE & TABLET (< lg): Expandable accordion route row */}
                      <div className="lg:hidden">
                        <button
                          type="button"
                          onClick={() => handleToggleMobile(route)}
                          aria-expanded={isOpenMobile}
                          className={`flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors sm:px-5 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-red-cta ${
                            isOpenMobile ? "bg-mist/75" : "active:bg-mist/60"
                          }`}
                        >
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2">
                              <span className="font-heading text-base font-bold text-navy-950">
                                {route.destination}
                              </span>
                              <span className="rounded-full bg-mist px-2.5 py-0.5 font-heading text-[11px] font-bold tabular-nums text-navy-950 ring-1 ring-border-subtle">
                                {route.approxKm} km
                              </span>
                            </div>
                            <p className="mt-0.5 truncate font-[family-name:var(--font-ibm-plex-sans)] text-xs text-ink-muted">
                              {route.note}
                            </p>
                          </div>

                          <ChevronDown
                            strokeWidth={2}
                            aria-hidden="true"
                            className={`h-4 w-4 shrink-0 text-navy-800 transition-transform duration-200 ${
                              isOpenMobile ? "rotate-180 text-red-cta" : ""
                            }`}
                          />
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpenMobile ? (
                            <m.div
                              initial={
                                reducedMotion
                                  ? { opacity: 0 }
                                  : { opacity: 0, height: 0 }
                              }
                              animate={
                                reducedMotion
                                  ? { opacity: 1 }
                                  : { opacity: 1, height: "auto" }
                              }
                              exit={
                                reducedMotion
                                  ? { opacity: 0 }
                                  : { opacity: 0, height: 0 }
                              }
                              transition={{
                                duration: reducedMotion ? 0.14 : 0.26,
                                ease: EASE,
                              }}
                              className="overflow-hidden border-t border-border-subtle/70 bg-mist/45"
                            >
                              <div className="space-y-3.5 px-4 pb-4 pt-3.5 sm:px-5">
                                {/* Proportional route line */}
                                <div>
                                  <div className="flex items-center justify-between text-[11px] font-medium text-ink-muted">
                                    <span>Mangalore</span>
                                    <span className="font-semibold tabular-nums text-navy-950">
                                      Approx. {route.approxKm} km · {tripMode}
                                    </span>
                                    <span>{route.destination}</span>
                                  </div>
                                  <div
                                    aria-hidden="true"
                                    className="mt-1.5 flex items-center gap-1.5"
                                  >
                                    <span className="h-2 w-2 rounded-full bg-navy-950" />
                                    <div className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-navy-950/12">
                                      <m.span
                                        initial={
                                          reducedMotion
                                            ? { scaleX: scalePct / 100 }
                                            : { scaleX: 0 }
                                        }
                                        animate={{ scaleX: scalePct / 100 }}
                                        transition={{
                                          duration: reducedMotion ? 0.12 : 0.4,
                                          ease: EASE,
                                        }}
                                        className="block h-full w-full origin-left rounded-full bg-red-cta"
                                      />
                                    </div>
                                    <span className="h-2 w-2 rounded-full bg-red-cta" />
                                  </div>
                                </div>

                                {/* Compact vehicle chips */}
                                <div className="flex flex-wrap gap-1.5">
                                  {QUICK_VEHICLES.map((v) => {
                                    const selected = vehicle === v;
                                    return (
                                      <button
                                        key={v}
                                        type="button"
                                        aria-pressed={selected}
                                        onClick={() => setVehicle(v)}
                                        className={`inline-flex min-h-[34px] cursor-pointer items-center rounded-lg border px-2.5 text-[11px] font-semibold transition-colors ${
                                          selected
                                            ? "border-navy-950 bg-navy-950 text-white"
                                            : "border-border-subtle bg-white text-navy-950"
                                        }`}
                                      >
                                        {v}
                                      </button>
                                    );
                                  })}
                                </div>

                                {/* Actions */}
                                <div className="flex flex-wrap items-center gap-2">
                                  <a
                                    href={rowWaUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={() =>
                                      trackEvent("whatsapp_click", {
                                        location: "route_board_mobile",
                                        label: route.destination,
                                        trip_type: tripMode,
                                        vehicle,
                                      })
                                    }
                                    className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-whatsapp px-4 text-sm font-semibold text-white transition-opacity hover:opacity-95"
                                  >
                                    <WhatsAppIcon className="h-4 w-4 shrink-0" />
                                    <span>Ask fare on WhatsApp</span>
                                  </a>

                                  {route.routeHref ? (
                                    <Link
                                      href={route.routeHref}
                                      className="inline-flex min-h-[44px] items-center justify-center gap-1 rounded-xl border border-border-subtle bg-white px-3.5 text-sm font-semibold text-navy-950"
                                    >
                                      <span>Guide</span>
                                      <ArrowRight
                                        strokeWidth={2}
                                        className="h-3.5 w-3.5 text-red-cta"
                                        aria-hidden="true"
                                      />
                                    </Link>
                                  ) : (
                                    <a
                                      href={BUSINESS.telHref}
                                      onClick={() =>
                                        trackEvent("call_click", {
                                          location: "route_board_mobile",
                                          label: route.destination,
                                        })
                                      }
                                      className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-border-subtle bg-white px-3.5 text-sm font-semibold text-navy-950"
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
                            </m.div>
                          ) : null}
                        </AnimatePresence>
                      </div>
                    </m.li>
                  );
                })}
              </AnimatePresence>
            </m.ul>
          </div>

          {/* Right Column (5/4 cols): Sticky Dark-Navy Route Preview Card (Desktop lg+) */}
          <aside
            aria-label="Selected route fare preview"
            className="hidden lg:sticky lg:top-24 lg:col-span-5 lg:block xl:col-span-4"
          >
            <div className="overflow-hidden rounded-[24px] bg-navy-950 text-white shadow-[0_24px_56px_rgba(1,11,47,0.22)]">
              <div aria-hidden="true" className="h-[3px] w-full bg-red-cta" />

              <div className="p-6">
                <AnimatePresence mode="wait" initial={false}>
                  <m.div
                    key={activeRoute.id}
                    initial={
                      reducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    exit={
                      reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }
                    }
                    transition={{
                      duration: reducedMotion ? 0.14 : 0.24,
                      ease: EASE,
                    }}
                  >
                    <p className="font-[family-name:var(--font-ibm-plex-sans)] text-xs font-medium text-white/65">
                      Selected route
                    </p>
                    <h3 className="mt-1 font-heading text-2xl font-bold leading-tight text-white">
                      Mangalore to {activeRoute.destination}
                    </h3>
                    <p className="mt-1.5 font-[family-name:var(--font-ibm-plex-sans)] text-sm text-white/78">
                      {activeRoute.note}
                    </p>

                    {/* Animated proportional route line */}
                    <div className="mt-5 rounded-2xl border border-white/12 bg-white/[0.05] p-4">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="font-heading text-xs font-semibold text-white/80">
                          Mangalore
                        </span>
                        <span className="font-heading text-xl font-bold tabular-nums text-white">
                          {activeRoute.approxKm} km
                        </span>
                      </div>

                      <div
                        aria-hidden="true"
                        className="relative my-3 flex items-center"
                      >
                        <span className="h-2.5 w-2.5 shrink-0 rounded-full border-2 border-white bg-navy-950" />
                        <div className="relative mx-1.5 h-[3px] flex-1 overflow-hidden rounded-full bg-white/16">
                          <m.span
                            key={`bar-${activeRoute.id}`}
                            initial={
                              reducedMotion
                                ? { scaleX: activeScalePct / 100 }
                                : { scaleX: 0 }
                            }
                            animate={{ scaleX: activeScalePct / 100 }}
                            transition={{
                              duration: reducedMotion ? 0.12 : 0.45,
                              ease: EASE,
                            }}
                            className="block h-full w-full origin-left rounded-full bg-brand-red"
                          />
                        </div>
                        <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-brand-red ring-4 ring-brand-red/25" />
                      </div>

                      <div className="flex items-center justify-between text-[11px] text-white/65">
                        <span>{tripMode}</span>
                        <span>{activeRoute.destination}</span>
                      </div>
                    </div>
                  </m.div>
                </AnimatePresence>

                {/* Synced Trip Type Toggle */}
                <div className="mt-5">
                  <p className="mb-2 font-[family-name:var(--font-ibm-plex-sans)] text-xs font-medium text-white/70">
                    Trip type
                  </p>
                  <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-white/[0.06] p-1">
                    {(["One-way", "Round trip"] as const).map((mode) => {
                      const selected = tripMode === mode;
                      return (
                        <button
                          key={mode}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => setTripMode(mode)}
                          className={`relative min-h-[38px] cursor-pointer rounded-lg text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-white ${
                            selected
                              ? "text-navy-950"
                              : "text-white/75 hover:text-white"
                          }`}
                        >
                          {selected ? (
                            <m.span
                              layoutId={
                                reducedMotion
                                  ? undefined
                                  : `card-mode-${cardModeId}`
                              }
                              transition={{
                                type: "spring",
                                stiffness: 400,
                                damping: 32,
                              }}
                              aria-hidden="true"
                              className="absolute inset-0 rounded-lg bg-white"
                            />
                          ) : null}
                          <span className="relative z-10">{mode}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Quick Vehicle Selection */}
                <div className="mt-4">
                  <p className="mb-2 font-[family-name:var(--font-ibm-plex-sans)] text-xs font-medium text-white/70">
                    Vehicle
                  </p>
                  <div className="grid grid-cols-2 gap-1.5">
                    {QUICK_VEHICLES.map((v) => {
                      const selected = vehicle === v;
                      return (
                        <button
                          key={v}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => setVehicle(v)}
                          className={`min-h-[38px] cursor-pointer rounded-xl border px-3 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-white ${
                            selected
                              ? "border-red-cta bg-red-cta text-white"
                              : "border-white/14 bg-white/[0.05] text-white/82 hover:border-white/30 hover:text-white"
                          }`}
                        >
                          {v}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Primary CTAs */}
                <div className="mt-5 space-y-2.5">
                  <m.a
                    href={activeWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileTap={reducedMotion ? undefined : { scale: 0.98 }}
                    transition={{ duration: 0.14 }}
                    onClick={() =>
                      trackEvent("whatsapp_click", {
                        location: "route_board_preview",
                        label: activeRoute.destination,
                        trip_type: tripMode,
                        vehicle,
                      })
                    }
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-whatsapp px-5 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(15,122,66,0.3)] transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <WhatsAppIcon className="h-4 w-4 shrink-0" />
                    <span>Ask fare on WhatsApp</span>
                  </m.a>

                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href={BUSINESS.telHref}
                      onClick={() =>
                        trackEvent("call_click", {
                          location: "route_board_preview",
                          label: activeRoute.destination,
                        })
                      }
                      className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-white/18 bg-white/[0.06] px-3 text-xs font-semibold text-white transition-colors hover:bg-white/14 focus-visible:outline-2 focus-visible:outline-white"
                    >
                      <Phone
                        strokeWidth={2}
                        className="h-3.5 w-3.5 text-brand-red"
                        aria-hidden="true"
                      />
                      <span>Call desk</span>
                    </a>

                    {activeRoute.routeHref ? (
                      <Link
                        href={activeRoute.routeHref}
                        className="inline-flex min-h-[42px] items-center justify-center gap-1 rounded-xl border border-white/18 bg-white/[0.06] px-3 text-xs font-semibold text-white transition-colors hover:bg-white/14 focus-visible:outline-2 focus-visible:outline-white"
                      >
                        <span>Route guide</span>
                        <ArrowRight
                          strokeWidth={2}
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                      </Link>
                    ) : (
                      <Link
                        href="#quick-booking"
                        className="inline-flex min-h-[42px] items-center justify-center gap-1 rounded-xl border border-white/18 bg-white/[0.06] px-3 text-xs font-semibold text-white transition-colors hover:bg-white/14 focus-visible:outline-2 focus-visible:outline-white"
                      >
                        <span>Full form</span>
                        <ArrowRight
                          strokeWidth={2}
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                      </Link>
                    )}
                  </div>
                </div>

                <p className="mt-4 font-[family-name:var(--font-ibm-plex-sans)] text-[11px] leading-relaxed text-white/60">
                  Fare confirmed on call or WhatsApp before pickup. Road
                  distances vary slightly by pickup point.
                </p>
              </div>
            </div>
          </aside>
        </div>

        <p className="mt-4 max-w-[72ch] font-[family-name:var(--font-ibm-plex-sans)] text-xs text-ink-muted">
          Road distances from Mangalore are approximate and vary slightly based
          on pickup area (Bajpe Airport, Hampankatta, Surathkal or Ullal).
        </p>
      </div>
    </section>
  );
}
