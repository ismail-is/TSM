import Image from "next/image";
import { ArrowRight, Clock, Compass, MapPin, Phone, ShieldCheck } from "lucide-react";
import { BUSINESS } from "@/data/business";
import {
  HeadingReveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/StaggerReveal";
import { FadeInSection } from "@/components/motion/FadeInSection";
import { TrackedActionLink } from "@/components/motion/TrackedActionLink";

const CHECKABLE_POINTS = [
  {
    icon: Clock,
    title: "24/7 Bookings & Pickups",
    detail:
      "Night arrivals at Bajpe Airport (IXE), early temple starts and railway pickups.",
    accent: true,
  },
  {
    icon: ShieldCheck,
    title: "Fare Told Before Trip",
    detail:
      "Clear rate, toll and waiting terms confirmed on call or WhatsApp beforehand.",
  },
  {
    icon: Compass,
    title: "Experienced Drivers",
    detail:
      "Local drivers who run NH 66, Manipal, Coorg, Charmadi and Shiradi ghats daily.",
  },
  {
    icon: MapPin,
    title: "Office in Hampankatta",
    detail: "Direct local travel desk opposite Tara Clinic, Mangalore 575001.",
  },
];

/**
 * Traviu Band 8 ("Why You Should Choose Our Company"):
 * Left: 2x2 elevated white feature cards + navy pill CTA.
 * Right: Two overlapping circular real TSM fleet/wedding photos anchored over a bold brand-red/navy curved wave.
 */
export function WhyTsmSection() {
  return (
    <section
      aria-labelledby="why-tsm-heading"
      className="tsm-bg-grid relative overflow-hidden bg-mist/70 py-16 sm:py-20"
    >
      {/* Signature Traviu curved accent wave bottom-right (TSM brand red + navy) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 -right-16 hidden h-72 w-[42%] rounded-tl-[180px] bg-red-cta lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 top-12 hidden h-64 w-64 rounded-full bg-navy-800/[0.06] lg:block"
      />

      <div className="relative z-10 w-full px-5 sm:px-8 lg:px-14 xl:px-20 2xl:px-28">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column (6 cols): Heading + 2x2 elevated white cards + navy pill CTA */}
          <div className="lg:col-span-6">
            <HeadingReveal className="max-w-[52ch]">
              <h2
                id="why-tsm-heading"
                className="font-heading text-[28px] font-bold leading-[1.18] text-navy-950 sm:text-[36px]"
              >
                Why book with TSM Travels
              </h2>
            </HeadingReveal>

            <StaggerContainer
              as="dl"
              stagger={0.07}
              className="mt-7 grid gap-4 sm:grid-cols-2"
            >
              {CHECKABLE_POINTS.map((point) => {
                const Icon = point.icon;
                return (
                  <StaggerItem
                    key={point.title}
                    y={10}
                    className="rounded-2xl border border-transparent bg-white p-4 shadow-[var(--shadow-card)] sm:p-5"
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                          point.accent
                            ? "bg-red-cta text-white"
                            : "bg-mist text-navy-950"
                        }`}
                        aria-hidden="true"
                      >
                        <Icon strokeWidth={1.85} className="h-5 w-5" />
                      </span>
                      <div>
                        <dt className="font-heading text-sm font-bold text-navy-950 sm:text-base">
                          {point.title}
                        </dt>
                        <dd className="mt-1 text-xs leading-relaxed text-ink-muted">
                          {point.detail}
                        </dd>
                      </div>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>

            <div className="mt-7">
              <TrackedActionLink
                href={BUSINESS.telHref}
                eventName="call_click"
                eventLocation="why_tsm"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-navy-800 pl-6 pr-5 text-sm font-semibold text-white shadow-[var(--shadow-pill)] transition-colors hover:bg-navy-950 sm:text-base"
              >
                <Phone strokeWidth={2} className="h-4 w-4" aria-hidden="true" />
                <span>Call {BUSINESS.phoneDisplay}</span>
                <ArrowRight strokeWidth={2} className="h-4 w-4" aria-hidden="true" />
              </TrackedActionLink>
            </div>
          </div>

          {/* Right column (6 cols): Overlapping circular real TSM fleet & wedding car collage */}
          <FadeInSection className="lg:col-span-6">
            <div className="relative mx-auto w-full max-w-[580px] pb-10 pt-2 lg:ml-auto lg:mr-0">
              {/* Large primary circle */}
              <div className="relative ml-auto aspect-square w-[82%] overflow-hidden rounded-full border-[6px] border-white bg-mist shadow-[var(--shadow-dock)]">
                <Image
                  src="/images/cars/5.jpeg"
                  alt="TSM Travels Mangalore KA-19 cabs lined up by the Arabian Sea"
                  fill
                  sizes="(max-width: 1024px) 80vw, 390px"
                  className="object-cover"
                />
              </div>

              {/* Smaller overlapping circle bottom-left */}
              <div className="absolute bottom-0 left-0 aspect-square w-[46%] overflow-hidden rounded-full border-[5px] border-white bg-mist shadow-[var(--shadow-elevated)]">
                <Image
                  src="/images/cars/35.jpeg"
                  alt="Chauffeur-driven decorated wedding car from TSM Travels Mangalore"
                  fill
                  sizes="220px"
                  className="object-cover"
                />
              </div>
            </div>
          </FadeInSection>
        </div>
      </div>
    </section>
  );
}
