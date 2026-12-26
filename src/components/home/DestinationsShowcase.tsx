"use client";

import { useId, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, m } from "motion/react";
import { ArrowRight, Compass, Landmark, MapPin, Mountain } from "lucide-react";
import { buildWhatsAppUrl } from "@/data/business";
import {
  DESTINATION_FILTERS,
  MANGALORE_DESTINATIONS,
  type DestinationCategory,
  type DestinationPlace,
} from "@/data/destinations";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { trackEvent } from "@/lib/analytics";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

const EASE = [0.16, 1, 0.3, 1] as const;

const CATEGORY_ICONS: Record<DestinationCategory, typeof Compass> = {
  all: Compass,
  temples: Landmark,
  "coast-hills": Mountain,
};

function PlaceActions({
  place,
  compact = false,
  onDark = true,
}: {
  place: DestinationPlace;
  compact?: boolean;
  onDark?: boolean;
}) {
  const secondaryHref = place.routeHref ?? "#quick-booking";
  const secondaryLabel = place.routeHref ? "Route guide" : "Book cab";

  return (
    <div className="flex items-center gap-2">
      <a
        href={buildWhatsAppUrl(place.whatsappMessage)}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() =>
          trackEvent("whatsapp_click", {
            location: "destinations_section",
            label: place.name,
          })
        }
        className={`inline-flex items-center justify-center gap-1.5 rounded-full bg-whatsapp font-semibold text-white transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 ${
          onDark ? "focus-visible:outline-white" : "focus-visible:outline-navy-950"
        } ${compact ? "min-h-[38px] px-3.5 text-xs" : "min-h-[42px] px-4 text-sm"}`}
      >
        <WhatsAppIcon className="h-4 w-4 shrink-0" />
        <span>Ask fare</span>
      </a>
      <Link
        href={secondaryHref}
        className={`inline-flex items-center justify-center gap-1 rounded-full border font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${
          onDark
            ? "border-white/30 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20 focus-visible:outline-white"
            : "border-border-subtle bg-white text-navy-950 hover:border-navy-800 hover:bg-mist focus-visible:outline-red-cta"
        } ${compact ? "min-h-[38px] px-3 text-xs" : "min-h-[42px] px-4 text-sm"}`}
      >
        <span>{secondaryLabel}</span>
        <ArrowRight strokeWidth={2} className="h-3.5 w-3.5" aria-hidden="true" />
      </Link>
    </div>
  );
}

export function DestinationsShowcase() {
  const reducedMotion = useReducedMotion();
  const filterGroupId = useId();
  const [category, setCategory] = useState<DestinationCategory>("all");

  const visiblePlaces =
    category === "all"
      ? MANGALORE_DESTINATIONS
      : MANGALORE_DESTINATIONS.filter((p) => p.category === category);

  // Bento mosaic only when the full set is shown (1 large + 5 tiles fills a 3x3 grid exactly).
  const useMosaic = visiblePlaces.length === 6;

  const countFor = (value: DestinationCategory) =>
    value === "all"
      ? MANGALORE_DESTINATIONS.length
      : MANGALORE_DESTINATIONS.filter((p) => p.category === value).length;

  return (
    <section
      id="destinations"
      aria-labelledby="destinations-heading"
      className="relative scroll-mt-20 border-t border-border-subtle bg-mist py-14 sm:py-20"
    >
      <div className="w-full px-5 sm:px-8 lg:px-14 xl:px-20 2xl:px-28">
        {/* Header: left title, right filter */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[54ch]">
            <h2
              id="destinations-heading"
              className="font-heading text-[30px] font-bold leading-[1.12] tracking-[-0.025em] text-navy-950 sm:text-[38px]"
            >
              Temples, beaches and hill trips from Mangalore
            </h2>
            <p className="mt-2.5 font-[family-name:var(--font-ibm-plex-sans)] text-[15px] leading-relaxed text-ink-muted sm:text-base">
              The city shrines, coastal forts and Western Ghats drives our
              drivers cover most often. Ask the fare for any of them on
              WhatsApp.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter Mangalore destinations"
            className="no-scrollbar -mx-5 flex gap-1.5 overflow-x-auto px-5 sm:mx-0 sm:inline-flex sm:w-fit sm:rounded-2xl sm:border sm:border-border-subtle sm:bg-white sm:p-1.5 sm:shadow-[var(--shadow-card)]"
          >
            {DESTINATION_FILTERS.map((f) => {
              const Icon = CATEGORY_ICONS[f.value];
              const active = category === f.value;
              return (
                <button
                  key={f.value}
                  type="button"
                  onClick={() => setCategory(f.value)}
                  aria-pressed={active}
                  className={`relative inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-xl px-3.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-cta ${
                    active
                      ? "text-white"
                      : "border border-border-subtle bg-white text-ink-muted hover:text-navy-950 sm:border-transparent sm:bg-transparent sm:hover:bg-mist"
                  }`}
                >
                  {active ? (
                    <m.span
                      layoutId={reducedMotion ? undefined : `dest-pill-${filterGroupId}`}
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-xl bg-navy-950 shadow-[0_8px_18px_rgba(1,11,47,0.2)]"
                    />
                  ) : null}
                  <Icon
                    strokeWidth={active ? 2 : 1.75}
                    className={`relative z-10 h-4 w-4 shrink-0 ${
                      active ? "text-brand-red" : "text-navy-800"
                    }`}
                    aria-hidden="true"
                  />
                  <span className="relative z-10">{f.label}</span>
                  <span
                    className={`relative z-10 inline-flex h-5 min-w-[20px] items-center justify-center rounded-full px-1.5 text-[11px] font-bold tabular-nums ${
                      active ? "bg-white/15 text-white" : "bg-mist text-navy-800"
                    }`}
                  >
                    {countFor(f.value)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* MOBILE (< sm): compact scannable list — no carousel, every place visible at a glance */}
        <ul className="mt-7 space-y-3 sm:hidden">
          <AnimatePresence mode="popLayout" initial={false}>
            {visiblePlaces.map((place) => (
              <m.li
                key={place.id}
                layout={!reducedMotion}
                initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reducedMotion ? 0.12 : 0.24, ease: EASE }}
                className="overflow-hidden rounded-2xl border border-border-subtle bg-white shadow-[var(--shadow-card)]"
              >
                <div className="flex gap-3 p-2.5">
                  <div className="relative h-[104px] w-[96px] shrink-0 overflow-hidden rounded-xl bg-navy-950">
                    <Image
                      src={place.imageSrc}
                      alt={place.imageAlt}
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col py-0.5 pr-1">
                    <div className="flex items-center gap-1.5 text-[11px] font-medium text-ink-muted">
                      <span className="text-red-cta">{place.categoryLabel}</span>
                      <span aria-hidden="true" className="h-1 w-1 rounded-full bg-border-subtle" />
                      <span className="tabular-nums">{place.distanceLabel}</span>
                    </div>
                    <h3 className="mt-1 font-heading text-[15px] font-bold leading-snug text-navy-950">
                      {place.name}
                    </h3>
                    <p className="mt-1 line-clamp-2 font-[family-name:var(--font-ibm-plex-sans)] text-xs leading-relaxed text-ink-muted">
                      {place.summary}
                    </p>
                  </div>
                </div>
                <div className="border-t border-border-subtle/80 bg-mist/50 px-2.5 py-2">
                  <PlaceActions place={place} compact onDark={false} />
                </div>
              </m.li>
            ))}
          </AnimatePresence>
        </ul>

        {/* TABLET & DESKTOP (sm+): photo mosaic */}
        <m.ul
          layout={!reducedMotion}
          className={`mt-8 hidden gap-4 sm:grid sm:grid-cols-2 ${
            useMosaic
              ? "lg:grid-cols-3 lg:auto-rows-[268px]"
              : "lg:grid-cols-2 lg:auto-rows-[320px]"
          }`}
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {visiblePlaces.map((place, idx) => {
              const isFeature = useMosaic && idx === 0;
              return (
                <m.li
                  key={place.id}
                  layout={!reducedMotion}
                  initial={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: reducedMotion ? 0.14 : 0.3, ease: EASE }}
                  className={`group relative isolate min-h-[300px] overflow-hidden rounded-[22px] bg-navy-950 lg:min-h-0 ${
                    isFeature ? "sm:col-span-2 lg:col-span-2 lg:row-span-2" : ""
                  }`}
                >
                  <Image
                    src={place.imageSrc}
                    alt={place.imageAlt}
                    fill
                    sizes={
                      isFeature
                        ? "(max-width: 1024px) 92vw, 840px"
                        : "(max-width: 1024px) 46vw, 420px"
                    }
                    className={`-z-10 object-cover transition-transform duration-700 ease-out ${
                      reducedMotion ? "" : "[@media(hover:hover)]:group-hover:scale-[1.04]"
                    }`}
                  />
                  {/* Bottom scrim keeps type readable on every photo */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(1,11,47,0.05)_0%,rgba(1,11,47,0.15)_40%,rgba(1,11,47,0.9)_100%)]"
                  />

                  {/* Distance tag */}
                  <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/92 px-3 py-1 text-xs font-semibold tabular-nums text-navy-950 shadow-xs backdrop-blur-sm">
                    <MapPin strokeWidth={2} className="h-3.5 w-3.5 text-red-cta" aria-hidden="true" />
                    {place.distanceLabel}
                  </span>

                  <div className={`absolute inset-x-0 bottom-0 ${isFeature ? "p-6 lg:p-7" : "p-5"}`}>
                    <p className="font-[family-name:var(--font-ibm-plex-sans)] text-xs font-medium text-white/80">
                      {place.categoryLabel}
                    </p>
                    <h3
                      className={`mt-1 font-heading font-bold leading-tight text-white ${
                        isFeature ? "text-[26px] lg:text-[32px]" : "text-lg"
                      }`}
                    >
                      {place.name}
                    </h3>
                    <p
                      className={`mt-1.5 font-[family-name:var(--font-ibm-plex-sans)] leading-relaxed text-white/82 ${
                        isFeature
                          ? "max-w-[52ch] text-[15px]"
                          : "line-clamp-2 text-[13px]"
                      }`}
                    >
                      {place.summary}
                    </p>
                    <div className={isFeature ? "mt-5" : "mt-3.5"}>
                      <PlaceActions place={place} compact={!isFeature} />
                    </div>
                  </div>
                </m.li>
              );
            })}
          </AnimatePresence>
        </m.ul>

        {/* Photo attribution (required by CC BY-SA licences) */}
        <p className="mt-5 font-[family-name:var(--font-ibm-plex-sans)] text-[11px] leading-relaxed text-ink-muted">
          Landmark photos via Wikimedia Commons (CC BY-SA):{" "}
          {visiblePlaces.map((place, idx) => (
            <span key={place.id}>
              {idx > 0 ? ", " : ""}
              <a
                href={place.photoSourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-border-subtle underline-offset-2 hover:text-navy-800"
              >
                {place.photoCredit}
              </a>
            </span>
          ))}
          .
        </p>
      </div>
    </section>
  );
}
