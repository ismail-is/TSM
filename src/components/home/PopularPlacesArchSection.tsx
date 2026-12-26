"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, m } from "motion/react";
import { ArrowRight, ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { buildWhatsAppUrl } from "@/data/business";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { trackEvent } from "@/lib/analytics";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

const EASE = [0.16, 1, 0.3, 1] as const;

interface ArchPlace {
  id: string;
  name: string;
  badge: string;
  highlight: string;
  actionLabel: string;
  imageSrc: string;
  imageAlt: string;
  href: string;
  whatsappText: string;
}

const ARCH_PLACES: ArchPlace[] = [
  {
    id: "mangalore-city",
    name: "Mangalore City",
    badge: "City Darshan",
    highlight: "Kudroli, Kadri & coastal beaches",
    actionLabel: "Book local cab",
    imageSrc: "/images/destinations/mangalore-city-card.jpg",
    imageAlt:
      "Golden illuminated Dravidian temple gopuram framed by coconut palms at twilight in Mangalore",
    href: "#quick-booking",
    whatsappText:
      "Hi TSM Travels, I need a local cab in Mangalore City for temple darshan and sightseeing. Please share the fare.",
  },
  {
    id: "udupi-malpe",
    name: "Udupi & Malpe",
    badge: "Approx. 60 km",
    highlight: "Sri Krishna Matha, Manipal & beach",
    actionLabel: "View Udupi route",
    imageSrc: "/images/destinations/udupi-malpe-card.jpg",
    imageAlt:
      "Traditional clay-tiled coastal Karnataka temple overlooking coconut palms and golden Malpe beach at sunset",
    href: "/mangalore-to-udupi-taxi",
    whatsappText:
      "Hi TSM Travels, I need a cab from Mangalore to Udupi and Malpe. Please share the fare.",
  },
  {
    id: "coorg-hills",
    name: "Coorg Hills",
    badge: "Approx. 135 km",
    highlight: "Coffee estates, Abbey Falls & ghats",
    actionLabel: "View Coorg route",
    imageSrc: "/images/destinations/coorg-hills-card.jpg",
    imageAlt:
      "Misty Western Ghats ridges, coffee plantations and cascading forest waterfall in Coorg at sunrise",
    href: "/mangalore-to-coorg-taxi",
    whatsappText:
      "Hi TSM Travels, I need a cab from Mangalore to Coorg. Please share the fare.",
  },
  {
    id: "bekal-fort",
    name: "Bekal Fort",
    badge: "Approx. 64 km",
    highlight: "Laterite sea bastion & coastal cove",
    actionLabel: "Explore outstation",
    imageSrc: "/images/destinations/bekal-fort-card.jpg",
    imageAlt:
      "Curved laterite stone sea bastion of Bekal Fort overlooking turquoise Arabian Sea waves and sandy beach at sunset",
    href: "/outstation-taxi-mangalore",
    whatsappText:
      "Hi TSM Travels, I need a cab from Mangalore to Bekal Fort. Please share the fare.",
  },
];

export function PopularPlacesArchSection() {
  const reducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(1);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const scrollRafRef = useRef<number | null>(null);
  const programmaticTimerRef = useRef<number | null>(null);
  const isProgrammaticScrollRef = useRef(false);

  const activePlace = ARCH_PLACES[activeIndex];

  // Track which snap card sits centered while swiping on mobile.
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

      cardRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const cardCenter = rect.left + rect.width / 2;
        const dist = Math.abs(centerX - cardCenter);
        if (dist < closestDist) {
          closestDist = dist;
          closestIdx = idx;
        }
      });

      setActiveIndex(closestIdx);
    });
  }, []);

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

  function scrollToMobileCard(index: number) {
    const clamped = (index + ARCH_PLACES.length) % ARCH_PLACES.length;
    setActiveIndex(clamped);
    const card = cardRefs.current[clamped];
    const scroller = scrollerRef.current;
    if (!card || !scroller) return;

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
      id="popular-drives"
      aria-labelledby="arch-places-heading"
      className="relative scroll-mt-20 overflow-hidden bg-white py-14 sm:py-18 lg:py-20"
    >
      <div className="w-full px-5 sm:px-8 lg:px-14 xl:px-20 2xl:px-28">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column (4 cols): Editorial Intro + Live Selected Route Actions */}
          <div className="lg:col-span-4">
            <h2
              id="arch-places-heading"
              className="font-heading text-[30px] font-bold leading-[1.12] tracking-[-0.025em] text-navy-950 sm:text-[36px]"
            >
              Popular drives from Mangalore
            </h2>
            <p className="mt-3 max-w-[44ch] font-[family-name:var(--font-ibm-plex-sans)] text-[15px] leading-relaxed text-ink-muted sm:text-base">
              Same-day coastal temple darshan, beach forts and Western Ghats
              hill trips with direct pickup from Hampankatta or IXE Airport.
            </p>

            {/* Live spotlight detail synced with hovered (desktop) or swiped (mobile) card */}
            <div className="mt-5 rounded-2xl border border-border-subtle bg-mist/75 p-4">
              <div className="flex items-center justify-between gap-2 text-xs font-medium text-ink-muted">
                <span className="inline-flex items-center gap-1.5 text-navy-950">
                  <MapPin
                    strokeWidth={2}
                    className="h-3.5 w-3.5 text-red-cta"
                    aria-hidden="true"
                  />
                  <span>Selected drive</span>
                </span>
                <span className="rounded-full bg-white px-2.5 py-0.5 font-semibold tabular-nums text-navy-800 ring-1 ring-border-subtle">
                  {activePlace.badge}
                </span>
              </div>

              <AnimatePresence mode="wait" initial={false}>
                <m.div
                  key={activePlace.id}
                  initial={
                    reducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: 6 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    reducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: -4 }
                  }
                  transition={{
                    duration: reducedMotion ? 0.12 : 0.22,
                    ease: EASE,
                  }}
                  className="mt-2"
                >
                  <p className="font-heading text-base font-bold text-navy-950">
                    {activePlace.name}
                  </p>
                  <p className="mt-0.5 font-[family-name:var(--font-ibm-plex-sans)] text-xs leading-relaxed text-ink-muted sm:text-[13px]">
                    {activePlace.highlight}
                  </p>
                </m.div>
              </AnimatePresence>
            </div>

            {/* Primary & Quick WhatsApp CTAs */}
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <Link
                href="/outstation-taxi-mangalore"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-red-cta pl-5 pr-4 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(214,13,18,0.22)] transition-colors hover:bg-brand-red focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-950"
              >
                <span>See all 11 routes</span>
                <ArrowRight
                  strokeWidth={2}
                  className="h-4 w-4"
                  aria-hidden="true"
                />
              </Link>

              <a
                href={buildWhatsAppUrl(activePlace.whatsappText)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("whatsapp_click", {
                    location: "popular_drives_section",
                    label: activePlace.name,
                  })
                }
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-whatsapp/25 bg-whatsapp/10 px-4 text-sm font-semibold text-whatsapp transition-colors hover:bg-whatsapp hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-950"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>Ask fare</span>
              </a>
            </div>
          </div>

          {/* Right Column (8 cols): Full-Bleed Portrait Arched Destination Cards */}
          <div className="min-w-0 lg:col-span-8">
            {/* MOBILE (< sm): Touch-native swipeable arch deck with scroll-synced focus animations */}
            <div className="sm:hidden">
              <div
                ref={scrollerRef}
                onScroll={handleMobileScroll}
                role="region"
                aria-label="Swipeable popular drives from Mangalore"
                className="no-scrollbar relative -mx-5 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-[10vw] pb-3 pt-1"
              >
                {ARCH_PLACES.map((place, index) => {
                  const isActive = index === activeIndex;
                  return (
                    <div
                      key={place.id}
                      ref={(el) => {
                        cardRefs.current[index] = el;
                      }}
                      className="w-[78vw] max-w-[292px] shrink-0 snap-center"
                    >
                      <m.div
                        animate={
                          reducedMotion
                            ? { opacity: 1 }
                            : {
                                scale: isActive ? 1 : 0.93,
                                opacity: isActive ? 1 : 0.78,
                                y: isActive ? 0 : 6,
                              }
                        }
                        whileTap={reducedMotion ? undefined : { scale: 0.97 }}
                        transition={{
                          type: "spring",
                          stiffness: 320,
                          damping: 28,
                        }}
                      >
                        <Link
                          href={place.href}
                          onFocus={() => setActiveIndex(index)}
                          className={`group relative block aspect-[3/4.05] w-full overflow-hidden rounded-t-[140px] rounded-b-[24px] bg-navy-950 text-white transition-shadow duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-cta ${
                            isActive
                              ? "ring-2 ring-red-cta shadow-[0_22px_44px_rgba(1,11,47,0.28)]"
                              : "ring-1 ring-border-subtle shadow-[var(--shadow-card)]"
                          }`}
                        >
                          <Image
                            src={place.imageSrc}
                            alt={place.imageAlt}
                            fill
                            decoding="async"
                            sizes="78vw"
                            className={`object-cover transition-transform duration-700 ease-out ${
                              isActive && !reducedMotion
                                ? "scale-[1.05]"
                                : "scale-100"
                            }`}
                          />

                          {/* Deep navy bottom scrim for guaranteed contrast */}
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/38 to-navy-950/10"
                          />

                          {/* Distance pill floating cleanly inside top arch */}
                          <span
                            className={`absolute left-1/2 top-4 z-10 -translate-x-1/2 whitespace-nowrap rounded-full px-3.5 py-1 text-[11px] font-semibold tabular-nums shadow-sm transition-colors duration-200 ${
                              isActive
                                ? "bg-red-cta text-white"
                                : "border border-white/25 bg-navy-950/80 text-white backdrop-blur-sm"
                            }`}
                          >
                            {place.badge}
                          </span>

                          {/* Bottom editorial caption */}
                          <m.div
                            animate={
                              reducedMotion
                                ? { opacity: 1 }
                                : {
                                    y: isActive ? 0 : 4,
                                    opacity: isActive ? 1 : 0.85,
                                  }
                            }
                            transition={{ duration: 0.25, ease: EASE }}
                            className="absolute inset-x-0 bottom-0 z-10 p-5 text-left"
                          >
                            <h3 className="font-heading text-xl font-bold leading-tight text-white">
                              {place.name}
                            </h3>
                            <p className="mt-1 font-[family-name:var(--font-ibm-plex-sans)] text-xs leading-snug text-white/82">
                              {place.highlight}
                            </p>
                            <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-white">
                              <span>{place.actionLabel}</span>
                              <ArrowRight
                                strokeWidth={2.2}
                                className="h-3.5 w-3.5 text-brand-red"
                                aria-hidden="true"
                              />
                            </span>
                          </m.div>
                        </Link>
                      </m.div>
                    </div>
                  );
                })}
              </div>

              {/* Mobile animated progress pill bar + Prev/Next controls */}
              <div className="mt-3 flex items-center justify-between gap-3">
                <div
                  role="tablist"
                  aria-label="Choose a destination card"
                  className="flex items-center gap-1.5"
                >
                  {ARCH_PLACES.map((place, index) => {
                    const isActive = index === activeIndex;
                    return (
                      <button
                        key={place.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={`Show ${place.name}`}
                        onClick={() => scrollToMobileCard(index)}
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
                    aria-label="Previous destination"
                    onClick={() => scrollToMobileCard(activeIndex - 1)}
                    className="inline-flex h-10 w-10 cursor-pointer touch-manipulation items-center justify-center rounded-full border border-border-subtle bg-white text-navy-950 shadow-xs transition-colors active:bg-mist focus-visible:outline-2 focus-visible:outline-red-cta"
                  >
                    <ChevronLeft strokeWidth={2} className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next destination"
                    onClick={() => scrollToMobileCard(activeIndex + 1)}
                    className="inline-flex h-10 w-10 cursor-pointer touch-manipulation items-center justify-center rounded-full border border-border-subtle bg-navy-950 text-white shadow-xs transition-colors active:bg-navy-800 focus-visible:outline-2 focus-visible:outline-red-cta"
                  >
                    <ChevronRight strokeWidth={2} className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            {/* TABLET & DESKTOP (sm+): 2x2 on Tablet, 4-Column Full-Bleed Arches on Desktop */}
            <div className="hidden sm:grid sm:grid-cols-2 sm:gap-4 lg:grid-cols-4 lg:gap-4">
              {ARCH_PLACES.map((place, index) => {
                const isActive = index === activeIndex;
                return (
                  <div key={place.id}>
                    <Link
                      href={place.href}
                      onMouseEnter={() => setActiveIndex(index)}
                      onFocus={() => setActiveIndex(index)}
                      className={`group relative flex aspect-[3/4.25] w-full flex-col justify-between overflow-hidden rounded-t-[130px] rounded-b-[22px] bg-navy-950 p-4 text-white transition-[transform,box-shadow,border-color] duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-cta ${
                        isActive
                          ? "ring-2 ring-red-cta shadow-[0_22px_42px_rgba(1,11,47,0.26)] [@media(hover:hover)]:-translate-y-1.5"
                          : "ring-1 ring-border-subtle/80 shadow-[var(--shadow-card)] [@media(hover:hover)]:hover:-translate-y-1 [@media(hover:hover)]:hover:shadow-[var(--shadow-card-hover)]"
                      }`}
                    >
                      <Image
                        src={place.imageSrc}
                        alt={place.imageAlt}
                        fill
                        decoding="async"
                        sizes="(max-width: 1024px) 44vw, (max-width: 1440px) 24vw, 280px"
                        className={`object-cover transition-transform duration-500 ease-out ${
                          !reducedMotion
                            ? "group-hover:scale-[1.07]"
                            : ""
                        }`}
                      />

                      {/* Multi-stop brand navy scrim keeping the sky/temple bright and bottom copy crisp */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(1,11,47,0.22)_0%,rgba(1,11,47,0.06)_40%,rgba(1,11,47,0.72)_74%,rgba(1,11,47,0.95)_100%)]"
                      />

                      {/* Distance badge nested cleanly under the arch crown */}
                      <div className="relative z-10 flex justify-center pt-1">
                        <span
                          className={`inline-flex rounded-full px-3 py-1 text-[11px] font-semibold tabular-nums shadow-xs transition-colors duration-200 ${
                            isActive
                              ? "bg-red-cta text-white"
                              : "border border-white/25 bg-navy-950/78 text-white backdrop-blur-sm group-hover:bg-red-cta group-hover:border-transparent"
                          }`}
                        >
                          {place.badge}
                        </span>
                      </div>

                      {/* Bottom typography inside the arch */}
                      <div className="relative z-10 text-left">
                        <h3 className="font-heading text-[17px] font-bold leading-tight text-white xl:text-[18px]">
                          {place.name}
                        </h3>
                        <p className="mt-1 line-clamp-2 font-[family-name:var(--font-ibm-plex-sans)] text-xs leading-snug text-white/82">
                          {place.highlight}
                        </p>
                        <span className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-white/95 transition-transform duration-200 group-hover:translate-x-0.5">
                          <span>{place.actionLabel}</span>
                          <ArrowRight
                            strokeWidth={2.2}
                            className="h-3.5 w-3.5 text-brand-red"
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
