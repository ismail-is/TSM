"use client";

import Image from "next/image";
import Link from "next/link";
import { m, useReducedMotion } from "motion/react";
import {
  ArrowDown,
  ArrowRight,
  Check,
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

function resolveVehiclePhoto(vehicleName: string): {
  src: string;
  alt: string;
} {
  const lower = vehicleName.toLowerCase();
  if (lower.includes("mini bus") && !lower.includes("& bus")) {
    return {
      src: "/images/cars/mini-bus-mangalore.jpg",
      alt: "22-seater Mini Bus available for hire in Mangalore",
    };
  }
  if (lower.includes("full-size bus") || lower.includes("mid-size bus") || lower.includes("bus")) {
    return {
      src: "/images/cars/coach-bus-mangalore.jpg",
      alt: "25, 33 and 49-seater buses available for hire in Mangalore",
    };
  }
  if (lower.includes("tempo traveller")) {
    return {
      src: "/images/cars/26.jpeg",
      alt: "12-seater Tempo Traveller for group trips from Mangalore",
    };
  }
  if (lower.includes("innova")) {
    return {
      src: "/images/cars/15.jpeg",
      alt: "Innova Crysta 6/7-seater cab in Mangalore",
    };
  }
  if (lower.includes("ertiga")) {
    return {
      src: "/images/cars/16.jpeg",
      alt: "6-seater Ertiga family cab in Mangalore",
    };
  }
  return {
    src: "/images/cars/10.jpeg",
    alt: "4-seater Sedan taxi in Mangalore",
  };
}

function makeSectionId(heading: string, idx: number): string {
  const slug = heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 42);
  return slug || `section-${idx + 1}`;
}

interface ServiceRoutePageClientProps {
  content: LandingPageContent;
  businessSchema: Record<string, unknown>;
  breadcrumbSchema: Record<string, unknown>;
  faqSchema: Record<string, unknown>;
}

export function ServiceRoutePageClient({
  content,
  businessSchema,
  breadcrumbSchema,
  faqSchema,
}: ServiceRoutePageClientProps) {
  const prefersReduced = useReducedMotion();

  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: content.breadcrumbLabel, path: content.slug },
  ];

  const reveal = { initial: false as const };

  const vehicleCount = content.vehicleOptions.length;
  const vehicleGridClass =
    vehicleCount === 3 || vehicleCount === 5
      ? "sm:grid-cols-2 lg:grid-cols-3"
      : "sm:grid-cols-2 lg:grid-cols-4";

  return (
    <>
      <JsonLd data={businessSchema} />
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={faqSchema} />

      {/* 1. Clean Split Hero with measured entrance motion & real vehicle photo */}
      <section className="relative overflow-hidden bg-navy-950 text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_82%_18%,rgba(2,44,130,0.58),transparent_70%)]"
        />
        <div className="relative mx-auto w-full max-w-[1280px] px-5 pb-12 pt-8 sm:px-8 sm:pb-16 sm:pt-12 lg:px-10 lg:pb-16 lg:pt-14">
          <Breadcrumbs items={breadcrumbs} dark />

          <div className="mt-4 grid items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-7">
              <m.h1
                initial={prefersReduced ? false : { y: 12 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.35, ease: EASE }}
                className="font-heading text-[clamp(2rem,4vw,3.1rem)] font-bold leading-[1.12] tracking-tight text-white text-balance"
              >
                {content.h1}
              </m.h1>

              <m.p
                initial={prefersReduced ? false : { y: 10 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.35, delay: 0.05, ease: EASE }}
                className="mt-4 max-w-[56ch] text-base leading-relaxed text-white/85 sm:text-lg"
              >
                {content.intro}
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
                  href="#vehicle-options"
                  className="inline-flex items-center gap-1.5 whitespace-nowrap underline-offset-4 transition-colors hover:text-white hover:underline"
                >
                  <span>Vehicle options</span>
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

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-navy-800/40 lg:h-full lg:min-h-[320px] lg:aspect-auto">
                <m.div
                  initial={prefersReduced ? false : { scale: 1.05 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.85, ease: EASE }}
                  className="relative h-full w-full"
                >
                  <Image
                    src={content.photoSrc || "/images/cars/15.jpeg"}
                    alt={content.photoAlt}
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
                  {content.photoLabel}
                  <span className="mx-2 text-white/50" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-white/85">24/7 local desk</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Clean Hairline Quick-Facts Strip (unboxed, balanced across 4 columns) */}
      <section
        aria-label="Key service facts"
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

      {/* 3. Vehicle Options Photo Cards (replaces dry horizontal table) */}
      <section
        id="vehicle-options"
        aria-labelledby="vehicle-options-heading"
        className="scroll-mt-20 border-b border-border-subtle bg-mist py-14 sm:py-20"
      >
        <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <m.div
            {...reveal}
            className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"
          >
            <div className="max-w-xl">
              <h2
                id="vehicle-options-heading"
                className="font-heading text-2xl font-bold tracking-tight text-navy-950 text-balance sm:text-[32px]"
              >
                {content.vehicleOptionsHeading}
              </h2>
              <p className="mt-2 text-base text-ink-muted">
                {content.vehicleOptionsIntro}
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

          <div className={`mt-10 grid gap-6 ${vehicleGridClass}`}>
            {content.vehicleOptions.map((row) => {
              const photo = resolveVehiclePhoto(row.vehicle);
              return (
                <article
                  key={row.vehicle}
                  className="group flex h-full flex-col"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-white">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 320px"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>

                  <div className="flex flex-1 flex-col pt-4">
                    <h3 className="font-heading text-lg font-bold text-navy-950">
                      {row.vehicle}
                    </h3>
                    <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium tabular-nums text-ink-muted">
                      <Users className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{row.seats}</span>
                    </p>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink-muted">
                      {row.suitedFor}
                    </p>
                    <TrackedActionLink
                      href={buildWhatsAppUrl(row.whatsappText)}
                      external
                      eventName="whatsapp_click"
                      eventLocation={`${content.slug}_cards`}
                      eventLabel={row.vehicle}
                      className="mt-4 inline-flex min-h-[42px] w-fit items-center gap-1.5 whitespace-nowrap rounded-full bg-whatsapp px-4 text-sm font-semibold text-white transition-opacity hover:opacity-95"
                    >
                      <WhatsAppIcon className="h-4 w-4 shrink-0" />
                      <span>Ask fare</span>
                    </TrackedActionLink>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Simplified Fare Enquiry Form */}
      <QuickBookingForm
        defaultTripType={content.defaultTripType}
        defaultDrop={content.defaultDrop}
        defaultVehicle={content.defaultVehicle}
        heading={`Check Fare for ${content.breadcrumbLabel}`}
      />

      {/* 5. Clean Editorial Guide + Sticky Booking Summary */}
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Numbered chapters */}
            <div className="space-y-10 lg:col-span-8">
              {content.sections.map((section, idx) => {
                const sectionId = makeSectionId(section.heading, idx);
                return (
                  <article
                    key={section.heading}
                    id={sectionId}
                    className="scroll-mt-24 border-t border-navy-950/15 pt-6 first:border-t-0 first:pt-0"
                  >
                    <span className="font-heading text-xs font-bold tabular-nums text-red-cta">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <h2 className="mt-1.5 font-heading text-2xl font-bold tracking-tight text-navy-950 text-balance sm:text-[28px]">
                      {section.heading}
                    </h2>
                    <div className="mt-3.5 max-w-[66ch] space-y-3.5 text-base leading-relaxed text-ink-muted">
                      {section.paragraphs.map((paragraph, pIdx) => (
                        <p key={pIdx}>{paragraph}</p>
                      ))}
                    </div>
                    {section.bullets && section.bullets.length > 0 ? (
                      <ul className="mt-5 space-y-2.5">
                        {section.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-3 text-sm leading-relaxed text-ink sm:text-base"
                          >
                            <span
                              className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-navy-950 text-white"
                              aria-hidden="true"
                            >
                              <Check className="h-3 w-3" strokeWidth={2.5} />
                            </span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </article>
                );
              })}
            </div>

            {/* Sticky right quick-desk panel (single level elevation, clean hairlines) */}
            <aside className="lg:col-span-4">
              <div className="rounded-2xl border border-border-subtle bg-mist/55 p-6 lg:sticky lg:top-24">
                <h3 className="font-heading text-lg font-bold text-navy-950">
                  Book from our Mangalore desk
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                  Clear fare confirmed upfront by call or WhatsApp before your
                  trip starts.
                </p>

                <dl className="mt-5 space-y-3 border-t border-border-subtle pt-4 text-sm">
                  <div className="flex items-baseline justify-between gap-3">
                    <dt className="text-ink-muted">Phone</dt>
                    <dd className="font-semibold tabular-nums text-navy-950">
                      {BUSINESS.phoneDisplay}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-3">
                    <dt className="text-ink-muted">Hours</dt>
                    <dd className="font-medium text-ink">
                      Open {BUSINESS.availability}
                    </dd>
                  </div>
                  <div className="border-t border-border-subtle pt-3">
                    <dt className="text-ink-muted">Office</dt>
                    <dd className="mt-0.5 text-ink">{BUSINESS.addressLine}</dd>
                  </div>
                </dl>

                <div className="mt-6 flex flex-col gap-2.5">
                  <TrackedActionLink
                    href={buildWhatsAppUrl(content.whatsappPrefill)}
                    external
                    eventName="whatsapp_click"
                    eventLocation={`${content.slug}_sidebar`}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-whatsapp px-5 text-sm font-semibold text-white transition-opacity hover:opacity-95"
                  >
                    <WhatsAppIcon className="h-4 w-4 shrink-0" />
                    <span>Ask Fare on WhatsApp</span>
                  </TrackedActionLink>
                  <TrackedActionLink
                    href={BUSINESS.telHref}
                    eventName="call_click"
                    eventLocation={`${content.slug}_sidebar`}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-white px-5 text-sm font-semibold text-navy-950 transition-colors hover:bg-navy-950 hover:text-white"
                  >
                    <Phone
                      strokeWidth={2}
                      className="h-4 w-4 shrink-0 text-red-cta"
                      aria-hidden="true"
                    />
                    <span className="tabular-nums">
                      Call {BUSINESS.phoneDisplay}
                    </span>
                  </TrackedActionLink>
                </div>

                {content.sections.length > 1 ? (
                  <nav
                    aria-label="On this page"
                    className="mt-6 border-t border-border-subtle pt-4"
                  >
                    <p className="text-xs font-semibold text-ink-muted">
                      On this page
                    </p>
                    <ul className="mt-2.5 space-y-2 text-sm">
                      {content.sections.map((section, idx) => (
                        <li key={section.heading}>
                          <a
                            href={`#${makeSectionId(section.heading, idx)}`}
                            className="inline-flex items-baseline gap-2 text-ink-muted transition-colors hover:text-navy-950"
                          >
                            <span className="text-xs font-semibold tabular-nums text-red-cta">
                              {String(idx + 1).padStart(2, "0")}
                            </span>
                            <span className="leading-snug">
                              {section.heading}
                            </span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </nav>
                ) : null}
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 6. FAQs */}
      <FaqAccordion
        faqs={content.faqs}
        heading={`Common questions about ${content.breadcrumbLabel}`}
        subtitle="Clear answers from our Mangalore travel desk before you book."
        bgClassName="bg-mist"
      />

      {/* 7. Related Services & Routes (hairline editorial grid) */}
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
