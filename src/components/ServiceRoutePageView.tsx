import Link from "next/link";
import { ArrowRight, Check, Phone } from "lucide-react";
import { BUSINESS, buildWhatsAppUrl } from "@/data/business";
import type { FaqItem } from "@/data/faqs";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildLocalBusinessSchema,
  type BreadcrumbItem,
} from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { TrackedActionLink } from "@/components/motion/TrackedActionLink";
import { FadeInSection } from "@/components/motion/FadeInSection";
import {
  HeroRevealGroup,
  HeroRevealItem,
} from "@/components/motion/HeroReveal";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/StaggerReveal";
import { QuickBookingForm } from "@/components/home/QuickBookingForm";
import { FaqAccordion } from "@/components/FaqAccordion";
import { VehiclePhotoFrame } from "@/components/VehiclePhotoFrame";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export interface PageFact {
  label: string;
  value: string;
}

export interface ContentSectionBlock {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface VehicleOptionRow {
  vehicle: string;
  seats: string;
  suitedFor: string;
  whatsappText: string;
}

export interface RelatedLinkItem {
  title: string;
  description: string;
  href: string;
}

export interface LandingPageContent {
  slug: string;
  breadcrumbLabel: string;
  eyebrow: string;
  h1: string;
  intro: string;
  whatsappPrefill: string;
  defaultTripType: "Local" | "Airport (IXE)" | "Outstation" | "Tour";
  defaultDrop?: string;
  defaultVehicle?: string;
  photoSrc?: string | null;
  photoLabel: string;
  photoExpectedPath: string;
  photoAlt: string;
  quickFacts: PageFact[];
  sections: ContentSectionBlock[];
  vehicleOptionsHeading: string;
  vehicleOptionsIntro: string;
  vehicleOptions: VehicleOptionRow[];
  faqs: FaqItem[];
  relatedHeading: string;
  relatedLinks: RelatedLinkItem[];
}

export function ServiceRoutePageView({
  content,
}: {
  content: LandingPageContent;
}) {
  const breadcrumbs: BreadcrumbItem[] = [
    { name: "Home", path: "/" },
    { name: content.breadcrumbLabel, path: content.slug },
  ];

  const businessSchema = buildLocalBusinessSchema(content.slug);
  const breadcrumbSchema = buildBreadcrumbSchema(breadcrumbs);
  const faqSchema = buildFaqSchema(content.faqs);

  return (
    <>
      <JsonLd data={businessSchema} />
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={faqSchema} />

      {/* Elevated Navy Page Hero with subtle living sheen & Agoda-style overlap room */}
      <section className="tsm-bg-navy-sheen relative overflow-hidden text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_65%_at_80%_15%,rgba(2,44,130,0.65),transparent_68%)]"
        />
        <div className="relative w-full px-5 pb-16 pt-10 sm:px-8 sm:pb-20 sm:pt-12 lg:px-14 lg:pb-20 lg:pt-14 xl:px-20 2xl:px-28">
          <Breadcrumbs items={breadcrumbs} dark />

          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <HeroRevealGroup className="lg:col-span-7">
              <HeroRevealItem>
                <h1 className="font-heading text-[30px] font-bold leading-[1.14] text-white sm:text-[38px] lg:text-[44px]">
                  {content.h1}
                </h1>
              </HeroRevealItem>

              <HeroRevealItem>
                <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-white/90 sm:text-lg">
                  {content.intro}
                </p>
              </HeroRevealItem>

              <HeroRevealItem>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <TrackedActionLink
                    href={BUSINESS.telHref}
                    eventName="call_click"
                    eventLocation={content.slug}
                    eventLabel="Call now"
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-red-cta pl-[22px] pr-6 text-base font-semibold text-white shadow-[0_4px_16px_oklch(0_0_0/0.25)] transition-colors hover:bg-brand-red focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
                  >
                    <Phone
                      strokeWidth={2}
                      className="h-5 w-5 shrink-0"
                      aria-hidden="true"
                    />
                    <span className="tabular-nums">
                      Call {BUSINESS.phoneDisplay}
                    </span>
                  </TrackedActionLink>

                  <TrackedActionLink
                    href={buildWhatsAppUrl(content.whatsappPrefill)}
                    external
                    eventName="whatsapp_click"
                    eventLocation={content.slug}
                    eventLabel="WhatsApp fare"
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-whatsapp pl-[22px] pr-6 text-base font-semibold text-white shadow-[0_4px_16px_oklch(0_0_0/0.2)] transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
                  >
                    <WhatsAppIcon className="h-5 w-5 shrink-0" />
                    <span>WhatsApp for Fare</span>
                  </TrackedActionLink>
                </div>
              </HeroRevealItem>
            </HeroRevealGroup>

            <HeroRevealGroup className="lg:col-span-5">
              <HeroRevealItem>
                <div className="rounded-2xl border border-white/15 bg-navy-950/60 p-1 shadow-[0_14px_38px_oklch(0_0_0/0.35)]">
                  <VehiclePhotoFrame
                    src={content.photoSrc ?? null}
                    alt={content.photoAlt}
                    label={content.photoLabel}
                    expectedPath={content.photoExpectedPath}
                    priority
                    darkSurface
                    radiusClassName="rounded-[11px]"
                  />
                </div>
              </HeroRevealItem>
            </HeroRevealGroup>
          </div>
        </div>
      </section>

      {/* Agoda-style Floating Quick-Facts Bar overlapping Hero edge */}
      <section aria-label="Key service facts" className="relative z-10 bg-white">
        <div className="w-full px-5 sm:px-8 lg:px-14 xl:px-20 2xl:px-28">
          <div className="-mt-8 rounded-2xl border border-transparent bg-white p-5 shadow-[var(--shadow-dock)] sm:-mt-10 sm:p-6">
            <StaggerContainer
              as="dl"
              stagger={0.05}
              className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-border-subtle"
            >
              {content.quickFacts.map((fact, idx) => (
                <StaggerItem
                  key={fact.label}
                  y={8}
                  className={idx > 0 ? "lg:pl-6" : ""}
                >
                  <dt className="text-xs font-semibold text-ink-muted">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 font-heading text-base font-bold text-navy-950">
                    {fact.value}
                  </dd>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </section>

      {/* Main Practical Guide + Airbnb-style Sticky Right Booking Card */}
      <section className="bg-white py-12 sm:py-16">
        <FadeInSection className="w-full px-5 sm:px-8 lg:px-14 xl:px-20 2xl:px-28">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-10 lg:col-span-8">
              {content.sections.map((section) => (
                <article
                  key={section.heading}
                  className="border-b border-border-subtle/75 pb-8 last:border-b-0 last:pb-0"
                >
                  <h2 className="font-heading text-2xl font-bold text-ink sm:text-[28px]">
                    {section.heading}
                  </h2>
                  <div className="mt-3 max-w-[68ch] space-y-3.5 text-base leading-relaxed text-ink-muted">
                    {section.paragraphs.map((paragraph, pIdx) => (
                      <p key={pIdx}>{paragraph}</p>
                    ))}
                  </div>
                  {section.bullets && section.bullets.length > 0 ? (
                    <ul className="mt-4 space-y-2.5">
                      {section.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-3 text-sm leading-relaxed text-ink sm:text-base"
                        >
                          <span
                            className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-navy-950 text-white"
                            aria-hidden="true"
                          >
                            <Check className="h-3.5 w-3.5" />
                          </span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </article>
              ))}
            </div>

            {/* Airbnb-style Sticky Right Booking Summary Card */}
            <aside className="lg:col-span-4 lg:self-start">
              <div className="sticky top-24 rounded-2xl border border-transparent bg-white p-6 shadow-[var(--shadow-elevated)]">
                <h2 className="font-heading text-lg font-bold text-ink">
                  Book directly with our Hampankatta desk
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  Send your date, pickup point and passenger count. We confirm
                  the fare and vehicle before your trip starts.
                </p>

                <dl className="mt-5 space-y-3 border-t border-border-subtle pt-4 text-sm">
                  <div className="flex items-baseline justify-between gap-3">
                    <dt className="font-semibold text-ink">Phone / WhatsApp</dt>
                    <dd className="font-semibold tabular-nums text-navy-800">
                      {BUSINESS.phoneDisplay}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-3">
                    <dt className="font-semibold text-ink">Availability</dt>
                    <dd className="text-ink-muted">
                      Open {BUSINESS.availability}
                    </dd>
                  </div>
                  <div className="border-t border-border-subtle/80 pt-3">
                    <dt className="font-semibold text-ink">Office</dt>
                    <dd className="mt-0.5 text-ink-muted">
                      {BUSINESS.addressLine}
                    </dd>
                  </div>
                </dl>

                <div className="mt-6 flex flex-col gap-2.5">
                  <TrackedActionLink
                    href={BUSINESS.telHref}
                    eventName="call_click"
                    eventLocation={`${content.slug}_sidebar`}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-red-cta px-4 text-sm font-semibold text-white transition-colors hover:bg-brand-red"
                  >
                    <Phone
                      strokeWidth={2}
                      className="h-4 w-4"
                      aria-hidden="true"
                    />
                    <span className="tabular-nums">
                      Call {BUSINESS.phoneDisplay}
                    </span>
                  </TrackedActionLink>
                  <TrackedActionLink
                    href={buildWhatsAppUrl(content.whatsappPrefill)}
                    external
                    eventName="whatsapp_click"
                    eventLocation={`${content.slug}_sidebar`}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-whatsapp px-4 text-sm font-semibold text-white transition-opacity hover:opacity-95"
                  >
                    <WhatsAppIcon className="h-4 w-4 shrink-0" />
                    <span>Ask Fare on WhatsApp</span>
                  </TrackedActionLink>
                </div>
              </div>
            </aside>
          </div>
        </FadeInSection>
      </section>

      {/* Vehicle Options Comparison Table */}
      <section
        aria-labelledby="vehicle-options-heading"
        className="border-y border-border-subtle bg-mist py-12 sm:py-16"
      >
        <FadeInSection className="w-full px-5 sm:px-8 lg:px-14 xl:px-20 2xl:px-28">
          <div className="max-w-[62ch]">
            <h2
              id="vehicle-options-heading"
              className="font-heading text-2xl font-bold text-ink sm:text-[30px]"
            >
              {content.vehicleOptionsHeading}
            </h2>
            <p className="mt-2 text-base text-ink-muted">
              {content.vehicleOptionsIntro}
            </p>
          </div>

          <p className="mt-4 text-xs font-medium text-ink-muted sm:hidden">
            Swipe sideways to view all columns and WhatsApp fare buttons →
          </p>
          <div className="mt-2 overflow-x-auto rounded-2xl border border-transparent bg-white shadow-[var(--shadow-card)] sm:mt-6">
            <table className="w-full min-w-[600px] border-collapse text-left text-sm sm:text-base">
              <thead>
                <tr className="border-b border-border-subtle bg-navy-950 text-white">
                  <th className="px-5 py-4 font-heading font-semibold">
                    Vehicle
                  </th>
                  <th className="px-5 py-4 font-heading font-semibold">
                    Seating
                  </th>
                  <th className="px-5 py-4 font-heading font-semibold">
                    Best Suited For
                  </th>
                  <th className="px-5 py-4 text-right font-heading font-semibold">
                    Enquiry
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                {content.vehicleOptions.map((row) => (
                  <tr
                    key={row.vehicle}
                    className="transition-colors hover:bg-mist/60"
                  >
                    <td className="px-5 py-4 font-heading font-semibold text-ink">
                      {row.vehicle}
                    </td>
                    <td className="px-5 py-4 whitespace-nowrap text-ink">
                      <span className="rounded-full bg-mist px-2.5 py-1 text-xs font-semibold tabular-nums text-navy-950">
                        {row.seats}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-ink-muted">
                      {row.suitedFor}
                    </td>
                    <td className="px-5 py-4 text-right">
                      <TrackedActionLink
                        href={buildWhatsAppUrl(row.whatsappText)}
                        external
                        eventName="whatsapp_click"
                        eventLocation={`${content.slug}_table`}
                        eventLabel={row.vehicle}
                        className="inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-whatsapp pl-3.5 pr-4 text-sm font-semibold text-white transition-opacity hover:opacity-95"
                      >
                        <WhatsAppIcon className="h-4 w-4 shrink-0" />
                        <span>Ask fare</span>
                      </TrackedActionLink>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </FadeInSection>
      </section>

      {/* Pre-configured Quick Booking Box */}
      <QuickBookingForm
        defaultTripType={content.defaultTripType}
        defaultDrop={content.defaultDrop}
        defaultVehicle={content.defaultVehicle}
        heading={`Check Fare for ${content.breadcrumbLabel}`}
      />

      {/* Page-specific FAQs */}
      <FaqAccordion
        faqs={content.faqs}
        heading={`Common questions about ${content.breadcrumbLabel}`}
        subtitle="Clear answers from our Mangalore travel desk before you book."
        bgClassName="bg-white"
      />

      {/* Internal Links to Related Services & Routes */}
      <section
        aria-labelledby="related-pages-heading"
        className="border-t border-border-subtle bg-mist py-12 sm:py-16"
      >
        <FadeInSection className="w-full px-5 sm:px-8 lg:px-14 xl:px-20 2xl:px-28">
          <h2
            id="related-pages-heading"
            className="font-heading text-xl font-bold text-ink sm:text-2xl"
          >
            {content.relatedHeading}
          </h2>
          <StaggerContainer
            as="ul"
            stagger={0.06}
            className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {content.relatedLinks.map((item) => (
              <StaggerItem key={item.href} as="li" y={10}>
                <Link
                  href={item.href}
                  className="group flex h-full flex-col justify-between rounded-2xl border border-transparent bg-white p-5 shadow-[var(--shadow-card)] transition-[transform,box-shadow] duration-200 [@media(hover:hover)]:hover:-translate-y-0.5 [@media(hover:hover)]:hover:shadow-[var(--shadow-card-hover)]"
                >
                  <div>
                    <h3 className="font-heading text-base font-semibold text-navy-950 group-hover:text-navy-800">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-ink-muted">
                      {item.description}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-red-cta">
                    <span>View details</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </FadeInSection>
      </section>
    </>
  );
}
