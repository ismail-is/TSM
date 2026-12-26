"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Luggage,
  Phone,
  Users,
} from "lucide-react";
import { BUSINESS, buildWhatsAppUrl } from "@/data/business";
import type { LandingPageContent } from "@/components/ServiceRoutePageView";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { QuickBookingForm } from "@/components/home/QuickBookingForm";
import { FaqAccordion } from "@/components/FaqAccordion";
import { TrackedActionLink } from "@/components/motion/TrackedActionLink";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

const EASE = [0.16, 1, 0.3, 1] as const;

type RouteCategory = "all" | "city" | "outstation";

interface AirportRouteRow {
  area: string;
  note: string;
  distance: string;
  duration: string;
  category: Exclude<RouteCategory, "all">;
  categoryLabel: string;
  whatsappText: string;
}

const AIRPORT_ROUTES: AirportRouteRow[] = [
  {
    area: "Hampankatta & Central Station",
    note: "Direct city transfer via Kavoor or Nantoor",
    distance: "13–15 km",
    duration: "30–35 min",
    category: "city",
    categoryLabel: "City",
    whatsappText:
      "Hi TSM Travels, please share the taxi fare between Mangalore Airport (IXE) and Hampankatta.",
  },
  {
    area: "Kadri, Bejai & Kankanady",
    note: "Hotels, homes and hospitals across central Mangalore",
    distance: "14–16 km",
    duration: "30–40 min",
    category: "city",
    categoryLabel: "City",
    whatsappText:
      "Hi TSM Travels, please share the taxi fare between Mangalore Airport (IXE) and Kadri / Bejai / Kankanady.",
  },
  {
    area: "NITK Surathkal",
    note: "Campus, hostel gates and coastal residences",
    distance: "22 km",
    duration: "40 min",
    category: "city",
    categoryLabel: "City",
    whatsappText:
      "Hi TSM Travels, please share the taxi fare between Mangalore Airport (IXE) and NITK Surathkal.",
  },
  {
    area: "Ullal & Someshwar",
    note: "South Mangalore homes, colleges and beach stays",
    distance: "24 km",
    duration: "45 min",
    category: "city",
    categoryLabel: "City",
    whatsappText:
      "Hi TSM Travels, please share the taxi fare between Mangalore Airport (IXE) and Ullal / Someshwar.",
  },
  {
    area: "Manipal & Udupi",
    note: "Direct coastal highway drop via Surathkal & Mulki",
    distance: "60 km",
    duration: "1 hr 30 min",
    category: "outstation",
    categoryLabel: "Outstation",
    whatsappText:
      "Hi TSM Travels, please share the taxi fare from Mangalore Airport (IXE) to Manipal / Udupi.",
  },
  {
    area: "Bekal Fort & Kasaragod",
    note: "Straight airport drop to resorts and coastal towns",
    distance: "64 km",
    duration: "1 hr 45 min",
    category: "outstation",
    categoryLabel: "Outstation",
    whatsappText:
      "Hi TSM Travels, please share the taxi fare from Mangalore Airport (IXE) to Bekal.",
  },
  {
    area: "Dharmasthala",
    note: "Direct temple pickup or round-trip darshan",
    distance: "73 km",
    duration: "2 hr",
    category: "outstation",
    categoryLabel: "Outstation",
    whatsappText:
      "Hi TSM Travels, please share the taxi fare from Mangalore Airport (IXE) to Dharmasthala.",
  },
  {
    area: "Coorg (Madikeri)",
    note: "Comfortable hill climb to resorts and homestays",
    distance: "135 km",
    duration: "3 hr 30 min",
    category: "outstation",
    categoryLabel: "Outstation",
    whatsappText:
      "Hi TSM Travels, please share the taxi fare from Mangalore Airport (IXE) to Coorg (Madikeri).",
  },
];

const PICKUP_STEPS = [
  {
    number: "01",
    title: "Share your flight details",
    description:
      "Send your flight number, pickup or drop time, destination, passengers and large bag count on WhatsApp or phone.",
  },
  {
    number: "02",
    title: "Get your fare upfront",
    description:
      "Our Hampankatta desk confirms the right vehicle size and exact fare before your trip begins — no guesswork at the terminal.",
  },
  {
    number: "03",
    title: "Driver details before pickup",
    description:
      "We share your driver’s name and phone number in advance. If your flight timing shifts, message us and we adjust pickup.",
  },
] as const;

const AIRPORT_FLEET = [
  {
    name: "Sedan",
    seats: "4 seats",
    bags: "Standard cabin + 2 bags",
    imageSrc: "/images/cars/10.jpeg",
    imageAlt: "4-seater Sedan taxi for Mangalore Airport IXE transfers",
    suitedFor: "Solo travellers, couples and light-luggage city or Udupi drops.",
    whatsappText:
      "Hi TSM Travels, please share the fare for a Sedan for Mangalore Airport (IXE) transfer.",
  },
  {
    name: "Ertiga",
    seats: "6 seats",
    bags: "Extra boot space for suitcases",
    imageSrc: "/images/cars/16.jpeg",
    imageAlt: "6-seater Ertiga cab for Mangalore Airport family transfers",
    suitedFor: "Small families (4–5 people) or 3–4 passengers with large bags.",
    whatsappText:
      "Hi TSM Travels, please share the fare for an Ertiga for Mangalore Airport (IXE) transfer.",
  },
  {
    name: "Innova Crysta",
    seats: "6 / 7 seats",
    bags: "Full luggage & wide seating",
    imageSrc: "/images/cars/15.jpeg",
    imageAlt: "Innova Crysta 6/7-seater cab for IXE airport highway runs",
    suitedFor: "Families, corporate visitors and highway drops to Manipal or Coorg.",
    whatsappText:
      "Hi TSM Travels, please share the fare for an Innova Crysta for Mangalore Airport (IXE) transfer.",
  },
  {
    name: "Tempo Traveller",
    seats: "12 seats",
    bags: "Dedicated group luggage bay",
    imageSrc: "/images/cars/26.jpeg",
    imageAlt: "12-seater Tempo Traveller for group pickups at Mangalore Airport",
    suitedFor: "Large family arrivals and wedding groups landing together at IXE.",
    whatsappText:
      "Hi TSM Travels, please share the fare for a 12-seat Tempo Traveller for Mangalore Airport (IXE) pickup.",
  },
] as const;

const QUOTE_CHECKLIST = [
  {
    step: "01",
    label: "Pickup or drop",
    detail: "Whether we meet you at Bajpe arrival or pick up from your address.",
  },
  {
    step: "02",
    label: "Exact locality or hotel",
    detail: "Hampankatta, Surathkal, Ullal, Manipal, Bekal or resort name.",
  },
  {
    step: "03",
    label: "Date & flight time",
    detail: "Include your flight number for arrivals so we track schedule changes.",
  },
  {
    step: "04",
    label: "Passengers & suitcases",
    detail: "Helps us match a Sedan, Ertiga, Innova Crysta or Tempo Traveller.",
  },
] as const;

interface AirportTaxiPageViewProps {
  content: LandingPageContent;
  businessSchema: Record<string, unknown>;
  breadcrumbSchema: Record<string, unknown>;
  faqSchema: Record<string, unknown>;
}

const ROUTE_TABS: { value: RouteCategory; label: string }[] = [
  { value: "all", label: "All Areas" },
  { value: "city", label: "Mangalore City" },
  { value: "outstation", label: "Outstation" },
];

export function AirportTaxiPageView({
  content,
  businessSchema,
  breadcrumbSchema,
  faqSchema,
}: AirportTaxiPageViewProps) {
  const prefersReduced = useReducedMotion();
  const [routeFilter, setRouteFilter] = useState<RouteCategory>("all");

  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: content.breadcrumbLabel, path: content.slug },
  ];

  const filteredRoutes =
    routeFilter === "all"
      ? AIRPORT_ROUTES
      : AIRPORT_ROUTES.filter((r) => r.category === routeFilter);

  const reveal = { initial: false as const };

  return (
    <>
      <JsonLd data={businessSchema} />
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={faqSchema} />

      {/* 1. Clean Split Hero with measured entrance motion & real airport cab photo */}
      <section className="relative overflow-hidden bg-navy-950 text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_82%_18%,rgba(2,44,130,0.58),transparent_70%)]"
        />
        <div className="relative mx-auto w-full max-w-[1280px] px-5 pb-12 pt-8 sm:px-8 sm:pb-16 sm:pt-12 lg:px-10 lg:pb-16 lg:pt-14">
          <Breadcrumbs items={breadcrumbs} dark />

          <div className="mt-4 grid items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left copy */}
            <div className="flex flex-col justify-center lg:col-span-7">
              <m.h1
                initial={prefersReduced ? false : { y: 12 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.35, ease: EASE }}
                className="font-heading text-[clamp(2rem,4vw,3.15rem)] font-bold leading-[1.12] tracking-tight text-white text-balance"
              >
                {content.h1}
              </m.h1>

              <m.p
                initial={prefersReduced ? false : { y: 10 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.35, delay: 0.05, ease: EASE }}
                className="mt-4 max-w-[54ch] text-base leading-relaxed text-white/85 sm:text-lg"
              >
                Pre-booked cabs at Mangalore International Airport (IXE), Bajpe
                — day and night. Clear fare confirmed before pickup, whether you
                are heading into the city, Manipal, Udupi or Coorg.
              </m.p>

              <m.div
                initial={prefersReduced ? false : { y: 10 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.35, delay: 0.1, ease: EASE }}
                className="mt-7 flex flex-wrap items-center gap-3"
              >
                <TrackedActionLink
                  href={buildWhatsAppUrl(content.whatsappPrefill)}
                  external
                  eventName="whatsapp_click"
                  eventLocation={content.slug}
                  eventLabel="Hero WhatsApp fare"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-whatsapp px-6 text-base font-semibold text-white transition-transform duration-150 hover:opacity-95 active:scale-[0.98] sm:w-auto"
                >
                  <WhatsAppIcon className="h-5 w-5 shrink-0" />
                  <span>Ask Fare on WhatsApp</span>
                </TrackedActionLink>

                <TrackedActionLink
                  href={BUSINESS.telHref}
                  eventName="call_click"
                  eventLocation={content.slug}
                  eventLabel="Hero call"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-white/10 px-5 text-base font-semibold text-white transition-colors duration-150 hover:bg-white/18 sm:w-auto"
                >
                  <Phone
                    strokeWidth={2}
                    className="h-4 w-4 shrink-0 text-brand-red"
                    aria-hidden="true"
                  />
                  <span className="tabular-nums">{BUSINESS.phoneDisplay}</span>
                </TrackedActionLink>
              </m.div>

              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-white/75">
                <a
                  href="#airport-routes"
                  className="inline-flex items-center gap-1.5 whitespace-nowrap underline-offset-4 transition-colors hover:text-white hover:underline"
                >
                  <span>Check route distances</span>
                  <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href="#book"
                  className="inline-flex items-center gap-1.5 whitespace-nowrap underline-offset-4 transition-colors hover:text-white hover:underline"
                >
                  <span>Quick fare form</span>
                  <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right visual frame */}
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-navy-800/40 lg:h-full lg:min-h-[320px] lg:aspect-auto">
                <m.div
                  initial={prefersReduced ? false : { scale: 1.05 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.85, ease: EASE }}
                  className="relative h-full w-full"
                >
                  <Image
                    src="/images/cars/12.jpeg"
                    alt="TSM Travels cab ready for Mangalore Airport IXE pickup and drop"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 480px"
                    className="object-cover"
                  />
                </m.div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-navy-950/85 via-navy-950/35 to-transparent"
                />
                <p className="absolute bottom-4 left-4 right-4 text-sm font-medium text-white">
                  Bajpe Terminal (IXE)
                  <span className="mx-2 text-white/50" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-white/85">24/7 pre-booked pickups</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Clean Hairline Quick-Facts Strip (full width, zero nested boxes) */}
      <section
        aria-label="Key airport service details"
        className="border-b border-border-subtle bg-white"
      >
        <div className="mx-auto w-full max-w-[1280px] px-5 py-7 sm:px-8 lg:px-10">
          <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-border-subtle">
            {content.quickFacts.map((fact, idx) => (
              <div
                key={fact.label}
                className={idx > 0 ? "lg:pl-6" : ""}
              >
                <dt className="text-xs font-medium text-ink-muted">
                  {fact.label}
                </dt>
                <dd className="mt-1 font-heading text-base font-bold text-navy-950">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 3. Interactive IXE Routes & Travel Times Ledger */}
      <section
        id="airport-routes"
        aria-labelledby="airport-routes-heading"
        className="scroll-mt-20 bg-white py-14 sm:py-20"
      >
        <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <m.div
            {...reveal}
            className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"
          >
            <div className="max-w-xl">
              <h2
                id="airport-routes-heading"
                className="font-heading text-2xl font-bold tracking-tight text-navy-950 text-balance sm:text-[32px]"
              >
                Popular pickups &amp; drops from IXE
              </h2>
              <p className="mt-2 text-base text-ink-muted">
                Approximate distance and drive time from Bajpe Airport. Tap any
                route to ask the fare on WhatsApp.
              </p>
            </div>

            <div
              role="group"
              aria-label="Filter airport routes"
              className="inline-flex shrink-0 items-center gap-1 self-start rounded-xl bg-mist p-1 sm:self-auto"
            >
              {ROUTE_TABS.map((tab) => {
                const active = routeFilter === tab.value;
                return (
                  <button
                    key={tab.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setRouteFilter(tab.value)}
                    className={`relative min-h-[38px] cursor-pointer whitespace-nowrap rounded-lg px-3.5 text-sm font-semibold transition-colors ${
                      active
                        ? "text-white"
                        : "text-ink-muted hover:text-navy-950"
                    }`}
                  >
                    {active ? (
                      <m.span
                        layoutId={
                          prefersReduced ? undefined : "ixe-route-filter-pill"
                        }
                        transition={{ duration: 0.2, ease: EASE }}
                        className="absolute inset-0 rounded-lg bg-navy-950"
                        aria-hidden="true"
                      />
                    ) : null}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </m.div>

          <m.div
            layout
            className="mt-8 grid border-t border-border-subtle md:grid-cols-2 md:gap-x-12"
          >
            <AnimatePresence mode="popLayout" initial={false}>
              {filteredRoutes.map((route) => (
                <m.div
                  key={route.area}
                  layout
                  initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    prefersReduced
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.98 }
                  }
                  transition={{ duration: 0.24, ease: EASE }}
                  className="group flex items-center justify-between gap-4 border-b border-border-subtle py-5"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                      <h3 className="font-heading text-base font-bold text-navy-950 sm:text-lg">
                        {route.area}
                      </h3>
                      <span className="text-xs text-ink-muted">
                        {route.categoryLabel}
                      </span>
                    </div>
                    <p className="mt-0.5 text-sm text-ink-muted">{route.note}</p>
                    <p className="mt-1.5 text-xs font-medium tabular-nums text-ink-muted">
                      <span>{route.distance}</span>
                      <span className="mx-1.5" aria-hidden="true">
                        ·
                      </span>
                      <span>{route.duration}</span>
                    </p>
                  </div>

                  <TrackedActionLink
                    href={buildWhatsAppUrl(route.whatsappText)}
                    external
                    eventName="whatsapp_click"
                    eventLocation="airport_route_ledger"
                    eventLabel={route.area}
                    className="inline-flex min-h-[40px] shrink-0 items-center gap-1 whitespace-nowrap rounded-full px-3.5 text-sm font-semibold text-whatsapp transition-colors hover:bg-mist"
                  >
                    <span>Get fare</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </TrackedActionLink>
                </m.div>
              ))}
            </AnimatePresence>
          </m.div>
        </div>
      </section>

      {/* 4. How Airport Pickup Works — 3 Simple Editorial Steps */}
      <section
        aria-labelledby="how-ixe-works-heading"
        className="border-y border-border-subtle bg-mist py-14 sm:py-20"
      >
        <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <m.div {...reveal} className="max-w-xl">
            <h2
              id="how-ixe-works-heading"
              className="font-heading text-2xl font-bold tracking-tight text-navy-950 text-balance sm:text-[32px]"
            >
              How airport pickup works
            </h2>
            <p className="mt-2 text-base text-ink-muted">
              Three straightforward steps for early-morning departures, late
              arrivals and direct outstation drops.
            </p>
          </m.div>

          <div className="mt-10 grid gap-8 md:grid-cols-3 md:gap-10">
            {PICKUP_STEPS.map((item) => (
              <div
                key={item.number}
                className="border-t border-navy-950/15 pt-5"
              >
                <span className="font-heading text-sm font-bold tabular-nums text-red-cta">
                  {item.number}
                </span>
                <h3 className="mt-2 font-heading text-xl font-bold text-navy-950">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-base">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <m.p
            {...reveal}
            className="mt-10 max-w-2xl text-sm text-ink-muted"
          >
            Flying out between <strong className="font-semibold text-navy-950 tabular-nums">3:00 AM and 5:00 AM</strong>?
            Book the evening before so your driver is assigned and ready at your
            doorstep on time.
          </m.p>
        </div>
      </section>

      {/* 5. Real Fleet Photo Grid for Airport Transfers */}
      <section
        aria-labelledby="airport-fleet-heading"
        className="bg-white py-14 sm:py-20"
      >
        <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <m.div
            {...reveal}
            className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"
          >
            <div className="max-w-xl">
              <h2
                id="airport-fleet-heading"
                className="font-heading text-2xl font-bold tracking-tight text-navy-950 text-balance sm:text-[32px]"
              >
                Pick the right cab for seats &amp; bags
              </h2>
              <p className="mt-2 text-base text-ink-muted">
                International and Gulf arrivals often carry extra suitcases.
                Choose by comfort and boot space.
              </p>
            </div>
            <Link
              href="/fleet"
              className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-navy-950 underline-offset-4 hover:underline"
            >
              <span>View full fleet</span>
              <ArrowRight className="h-4 w-4 text-red-cta" aria-hidden="true" />
            </Link>
          </m.div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {AIRPORT_FLEET.map((cab) => (
              <article
                key={cab.name}
                className="group flex h-full flex-col"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-mist">
                  <Image
                    src={cab.imageSrc}
                    alt={cab.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 290px"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-1 flex-col pt-4">
                  <h3 className="font-heading text-lg font-bold text-navy-950">
                    {cab.name}
                  </h3>
                  <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-ink-muted">
                    <span className="inline-flex items-center gap-1 tabular-nums">
                      <Users className="h-3.5 w-3.5" aria-hidden="true" />
                      {cab.seats}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <Luggage className="h-3.5 w-3.5" aria-hidden="true" />
                      {cab.bags}
                    </span>
                  </p>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink-muted">
                    {cab.suitedFor}
                  </p>
                  <TrackedActionLink
                    href={buildWhatsAppUrl(cab.whatsappText)}
                    external
                    eventName="whatsapp_click"
                    eventLocation="airport_fleet_card"
                    eventLabel={cab.name}
                    className="mt-4 inline-flex min-h-[42px] w-fit items-center gap-1.5 whitespace-nowrap rounded-full bg-whatsapp px-4 text-sm font-semibold text-white transition-opacity hover:opacity-95"
                  >
                    <WhatsAppIcon className="h-4 w-4 shrink-0" />
                    <span>Ask {cab.name} fare</span>
                  </TrackedActionLink>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Simplified Fare Enquiry Form */}
      <QuickBookingForm
        defaultTripType={content.defaultTripType}
        defaultDrop={content.defaultDrop}
        defaultVehicle={content.defaultVehicle}
        heading="Check Fare for Mangalore Airport Taxi (IXE)"
      />

      {/* 7. Concise Coastal Guide + Quote Checklist (balanced 2-col editorial split) */}
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <m.div {...reveal} className="flex flex-col justify-center lg:col-span-6">
              <h2 className="font-heading text-2xl font-bold tracking-tight text-navy-950 text-balance sm:text-[30px]">
                Direct transfers beyond Mangalore city
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ink-muted">
                Heading straight from Bajpe Airport to Manipal University,
                Udupi Sri Krishna Matha, Bekal resorts or Coorg homestays?
                Booking an outstation-ready cab directly at IXE avoids changing
                vehicles in town with heavy luggage.
              </p>

              <div className="mt-8 border-t border-border-subtle pt-6">
                <h3 className="font-heading text-base font-bold text-navy-950">
                  Share these 4 details for a quick fare reply
                </h3>
                <ul className="mt-4 divide-y divide-border-subtle/80">
                  {QUOTE_CHECKLIST.map((item) => (
                    <li key={item.step} className="flex gap-4 py-3">
                      <span className="font-heading text-xs font-bold tabular-nums text-red-cta pt-0.5">
                        {item.step}
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-navy-950">
                          {item.label}
                        </p>
                        <p className="mt-0.5 text-sm text-ink-muted">
                          {item.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </m.div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-mist lg:h-full lg:min-h-[420px] lg:aspect-auto">
                <Image
                  src="/images/destinations/mangalore-coastal-drive.jpg"
                  alt="Coastal highway drive from Mangalore Airport toward Surathkal and Udupi"
                  fill
                  sizes="(max-width: 1024px) 100vw, 600px"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-navy-950/85 via-navy-950/35 to-transparent"
                />
                <p className="absolute bottom-5 left-5 right-5 text-sm text-white/90">
                  <strong className="font-semibold text-white">
                    NH 66 coastal corridor
                  </strong>
                  <span className="mx-2 text-white/50" aria-hidden="true">
                    ·
                  </span>
                  Direct rides to Surathkal, Manipal, Udupi &amp; Bekal
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FAQs */}
      <FaqAccordion
        faqs={content.faqs}
        heading={`Common questions about ${content.breadcrumbLabel}`}
        subtitle="Clear answers from our Mangalore travel desk before you book."
        bgClassName="bg-mist"
      />

      {/* 9. Related Routes & Services */}
      <section
        aria-labelledby="related-pages-heading"
        className="border-t border-border-subtle bg-white py-14 sm:py-16"
      >
        <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <h2
            id="related-pages-heading"
            className="font-heading text-xl font-bold text-navy-950 sm:text-2xl"
          >
            {content.relatedHeading}
          </h2>
          <ul className="mt-6 grid divide-y divide-border-subtle border-t border-border-subtle sm:grid-cols-2 sm:gap-x-10 sm:divide-y-0 lg:grid-cols-4">
            {content.relatedLinks.map((item) => (
              <li
                key={item.href}
                className="border-b border-border-subtle py-5"
              >
                <Link
                  href={item.href}
                  className="group flex h-full flex-col justify-between"
                >
                  <div>
                    <h3 className="font-heading text-base font-bold text-navy-950 transition-colors group-hover:text-navy-800">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                      {item.description}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-red-cta">
                    <span>Explore route</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
