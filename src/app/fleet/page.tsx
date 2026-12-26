import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import {
  HeroRevealGroup,
  HeroRevealItem,
} from "@/components/motion/HeroReveal";
import { BUSINESS, buildWhatsAppUrl } from "@/data/business";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildLocalBusinessSchema,
} from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { TrackedActionLink } from "@/components/motion/TrackedActionLink";
import { FadeInSection } from "@/components/motion/FadeInSection";
import { FleetShowcase } from "@/components/home/FleetShowcase";
import { QuickBookingForm } from "@/components/home/QuickBookingForm";
import { FaqAccordion } from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: "Our Taxi, Tempo Traveller & Bus Fleet in Mangalore",
  description:
    "Explore TSM Travels fleet in Mangalore: 4-seat Sedan, 6-seat Ertiga, 6/7-seat Innova Crysta, 12-seat Tempo Traveller, 22-seat Mini Bus and 25, 33 & 49-seat buses. +91 8861505754.",
  alternates: {
    canonical: "/fleet",
  },
};

const FLEET_FAQS = [
  {
    question: "Which vehicle is best for 4 passengers with airport luggage?",
    answer:
      "If you have 4 adults with 3 to 4 large suitcases from Mangalore Airport (IXE), choose an Ertiga or Innova Crysta instead of a Sedan so bags fit comfortably.",
  },
  {
    question: "Do all vehicles come with a driver?",
    answer:
      "Yes, every Sedan, Ertiga, Innova Crysta, Tempo Traveller, Mini Bus and full-size bus is supplied with an experienced local driver.",
  },
  {
    question: "Can we hire multiple vehicles together for a wedding or office event?",
    answer:
      "Yes. You can combine Sedans, Innova Crystas, 12-seat Tempo Travellers and 22 to 49-seat buses in one booking through our Hampankatta desk.",
  },
  {
    question: "How do I know which vehicle fits our budget and route?",
    answer:
      "Send your passenger count, luggage estimate and route on WhatsApp (+91 8861505754). We suggest the right seating tier and confirm the fare before you travel.",
  },
];

export default function FleetPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Fleet", path: "/fleet" },
  ];

  return (
    <>
      <JsonLd data={buildLocalBusinessSchema("/fleet")} />
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />
      <JsonLd data={buildFaqSchema(FLEET_FAQS)} />

      {/* Navy Hero */}
      <section className="bg-navy-950 text-white">
        <div className="w-full px-5 py-10 sm:px-8 sm:py-12 lg:px-14 lg:py-14 xl:px-20 2xl:px-28">
          <Breadcrumbs items={breadcrumbs} dark />
          <HeroRevealGroup className="max-w-[740px]">
            <HeroRevealItem>
              <h1 className="font-heading text-[30px] font-bold leading-[1.16] text-white sm:text-[40px]">
                Our Taxi, Tempo Traveller &amp; Bus Fleet in Mangalore
              </h1>
            </HeroRevealItem>
            <HeroRevealItem>
              <p className="mt-4 text-base leading-relaxed text-white/90 sm:text-lg">
                Pick the exact vehicle size for your airport transfer, city work,
                outstation tour or wedding function. Every booking includes a
                local driver and clear fare confirmation before pickup.
              </p>
            </HeroRevealItem>
            <HeroRevealItem>
              <div className="mt-6 flex flex-wrap gap-3">
                <TrackedActionLink
                  href={BUSINESS.telHref}
                  eventName="call_click"
                  eventLocation="fleet_hero"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-red-cta px-6 text-base font-semibold text-white transition-colors hover:bg-brand-red sm:w-auto"
                >
                  <Phone className="h-5 w-5" aria-hidden="true" />
                  <span>Call {BUSINESS.phoneDisplay}</span>
                </TrackedActionLink>
                <TrackedActionLink
                  href={buildWhatsAppUrl(
                    "Hi TSM Travels, please help me pick a vehicle and share the fare."
                  )}
                  external
                  eventName="whatsapp_click"
                  eventLocation="fleet_hero"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-whatsapp px-6 text-base font-semibold text-white transition-opacity hover:opacity-95 sm:w-auto"
                >
                  <WhatsAppIcon className="h-5 w-5 shrink-0" />
                  <span>WhatsApp for Fare</span>
                </TrackedActionLink>
              </div>
            </HeroRevealItem>
          </HeroRevealGroup>
        </div>
      </section>

      {/* Interactive Fleet Showcase with Group Size Filter */}
      <FleetShowcase />

      {/* Practical Selection Guide (Unique 500+ word guide) */}
      <section className="bg-white py-14 sm:py-16">
        <FadeInSection className="w-full px-5 sm:px-8 lg:px-14 xl:px-20 2xl:px-28">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-8">
              <div>
                <h2 className="font-heading text-2xl font-bold text-ink sm:text-[30px]">
                  How to pick the right vehicle for Mangalore roads and group size
                </h2>
              </div>

              <div className="max-w-[68ch] space-y-4 text-base leading-relaxed text-ink-muted">
                <p>
                  Choosing a taxi in Mangalore is not only about counting seats
                  — suitcase size, travel distance and road terrain matter just
                  as much. A 4-seater Sedan is easy to park around Hampankatta,
                  Surathkal and city hospitals, and keeps fares economical for
                  solo business travellers, couples and quick Bajpe Airport
                  (IXE) drops with standard cabin bags.
                </p>
                <p>
                  For 4 to 6 passengers, our 6-seater Ertiga is a practical
                  family cab for Udupi, Manipal, Bekal and Dharmasthala day
                  trips. When you are climbing Sampaje, Charmadi or Shiradi ghat
                  roads toward Coorg, Mysore or Bangalore — or travelling with
                  senior citizens who prefer wider seats and stronger suspension
                  — stepping up to our 6/7-seater Innova Crysta makes long hours
                  on the highway noticeably easier.
                </p>
                <p>
                  Once your group reaches 8 to 12 people, our 12-seater Tempo
                  Traveller avoids splitting family members across two separate
                  cars and gives everyone a shared luggage bay for multi-day
                  temple circuits or Coorg holidays. For weddings, institutional
                  excursions and large pilgrimage tours, our 22-seat Mini Bus
                  and 25, 33 and 49-seat buses move the entire group on a single
                  timetable.
                </p>
              </div>
            </div>

            <aside className="lg:col-span-4">
              <div className="rounded-2xl border border-transparent bg-white p-6 shadow-[var(--shadow-elevated)]">
                <h3 className="font-heading text-lg font-bold text-ink">
                  Dedicated Vehicle &amp; Service Pages
                </h3>
                <ul className="mt-4 divide-y divide-border-subtle text-sm">
                  {[
                    {
                      label: "Innova & Innova Crysta Cabs",
                      href: "/innova-cab-mangalore",
                    },
                    {
                      label: "12-Seater Tempo Traveller",
                      href: "/tempo-traveller-mangalore",
                    },
                    {
                      label: "22-Seat Mini Bus & 25/33/49-Seat Buses",
                      href: "/mini-bus-hire-mangalore",
                    },
                    {
                      label: "Mangalore Airport (IXE) Transfers",
                      href: "/airport-taxi-mangalore",
                    },
                    {
                      label: "Wedding Car Rental",
                      href: "/wedding-car-rental-mangalore",
                    },
                  ].map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="flex min-h-[44px] items-center justify-between gap-2 font-semibold text-navy-950 hover:text-navy-800"
                      >
                        <span>{item.label}</span>
                        <ArrowRight
                          className="h-4 w-4 shrink-0 text-red-cta"
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </FadeInSection>
      </section>

      <QuickBookingForm heading="Ask the Fare for Any Vehicle" />
      <FaqAccordion
        faqs={FLEET_FAQS}
        heading="Fleet Questions"
        subtitle="Common questions about seating capacity, luggage and driver bookings."
        bgClassName="bg-white"
      />
    </>
  );
}
