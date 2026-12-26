import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  CarFront,
  Clock,
  Compass,
  Mail,
  MapPin,
  Navigation,
  Phone,
  ShieldCheck,
  Users,
} from "lucide-react";
import { BUSINESS, buildWhatsAppUrl } from "@/data/business";
import {
  buildBreadcrumbSchema,
  buildLocalBusinessSchema,
} from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FadeInSection } from "@/components/motion/FadeInSection";
import {
  HeroRevealGroup,
  HeroRevealItem,
} from "@/components/motion/HeroReveal";
import {
  HeadingReveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/StaggerReveal";
import { TrackedActionLink } from "@/components/motion/TrackedActionLink";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export const metadata: Metadata = {
  title: "About TSM Travels | Hampankatta, Mangalore Taxi Service",
  description:
    "Learn about TSM Travels (Taxi Services Mangalore), our 24/7 local travel desk in Hampankatta, our fleet from Sedans to 49-seat buses, and the coastal and ghat routes we serve.",
  alternates: {
    canonical: "/about",
  },
};

const CORE_PILLARS = [
  {
    icon: Clock,
    title: "24/7 Local Dispatch",
    description:
      "Day and night bookings for early-morning Mangalore Airport (IXE) flights, late trains at Mangalore Central and temple starts.",
  },
  {
    icon: ShieldCheck,
    title: "Fare Told Before Travel",
    description:
      "We share clear vehicle, toll and waiting terms on call or WhatsApp before your cab leaves, with no surprise add-ons.",
  },
  {
    icon: Navigation,
    title: "Experienced Ghat Drivers",
    description:
      "Regular coastal Karnataka drivers familiar with Hampankatta, Surathkal, Manipal, NH 66, Sampaje, Charmadi and Shiradi ghat roads.",
  },
  {
    icon: CarFront,
    title: "4 to 49-Seat Fleet",
    description:
      "One local desk for 4-seat Sedans, 6-seat Ertigas, 6/7-seat Innova Crystas, 12-seat Tempo Travellers, 22-seat Mini Buses and buses.",
  },
];

const WHY_CHOOSE_ITEMS = [
  {
    icon: Building2,
    title: "Direct Hampankatta Office",
    description:
      "You deal directly with our Ground Floor, GHS, Opposite Tara Clinic travel desk in Hampankatta rather than an outside call centre. Walk in or call anytime to plan family itineraries.",
  },
  {
    icon: Compass,
    title: "Coastal, Temple & Highway Routes",
    description:
      "Regular one-way drops and multi-day tours covering Bajpe Airport (IXE), Udupi (60 km), Bekal (64 km), Dharmasthala (73 km), Kukke Subramanya (110 km), Kollur (129 km), Coorg (135 km), Mysore, Bangalore and Goa.",
  },
  {
    icon: Users,
    title: "Family, Corporate & Wedding Coordination",
    description:
      "Whether it is a solo airport run, visiting doctors and engineers travelling to NITK Surathkal or KMC Manipal, or a multi-bus wedding schedule, one coordinator manages every pickup.",
  },
];

const REAL_FACTS_BAR = [
  { value: "24/7", label: "Hampankatta booking desk" },
  { value: "6 tiers", label: "Sedan to 49-seat bus fleet" },
  { value: "11 routes", label: "Outstation & temple corridors" },
  { value: "IXE", label: "Direct Bajpe Airport pickups" },
];

const QUICK_EXPLORE_LINKS = [
  { label: "Mangalore Airport Taxi (IXE)", href: "/airport-taxi-mangalore" },
  { label: "Outstation Taxi", href: "/outstation-taxi-mangalore" },
  { label: "Full Vehicle Fleet", href: "/fleet" },
  { label: "Innova Crysta Cabs", href: "/innova-cab-mangalore" },
  { label: "12-Seat Tempo Traveller", href: "/tempo-traveller-mangalore" },
  { label: "Mangalore to Coorg", href: "/mangalore-to-coorg-taxi" },
  { label: "Mangalore to Udupi", href: "/mangalore-to-udupi-taxi" },
  { label: "Contact Office", href: "/contact" },
];

export default function AboutPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
  ];

  return (
    <>
      <JsonLd data={buildLocalBusinessSchema("/about")} />
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />

      {/* 1. Rounded Inset Banner Hero (matching reference rounded banner architecture) */}
      <section className="bg-white px-4 pb-6 pt-6 sm:px-6 sm:pt-8 lg:px-8">
        <div className="relative flex min-h-[260px] w-full items-center overflow-hidden rounded-[28px] bg-navy-950 px-6 py-12 text-white shadow-[var(--shadow-elevated)] sm:min-h-[320px] sm:px-12 lg:px-16">
          <Image
            src="/images/destinations/bekal-fort-kasaragod-real.jpg"
            alt="Arabian Sea coast and Bekal Fort ramparts along the Mangalore coastal corridor"
            fill
            priority
            sizes="(max-width: 1200px) 100vw, 1200px"
            className="object-cover object-center opacity-35"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-navy-950/92 via-navy-950/78 to-navy-950/55"
          />

          <HeroRevealGroup className="relative z-10 max-w-[680px]">
            <HeroRevealItem>
              <h1 className="font-heading text-[34px] font-bold leading-[1.12] text-white sm:text-[46px] lg:text-[52px]">
                About TSM Travels
              </h1>
            </HeroRevealItem>

            <HeroRevealItem>
              <div className="mt-3">
                <Breadcrumbs items={breadcrumbs} dark />
              </div>
            </HeroRevealItem>

            <HeroRevealItem>
              <p className="mt-2 max-w-[56ch] text-base leading-relaxed text-white/88 sm:text-lg">
                Taxi Services Mangalore — a local 24/7 cab, Tempo Traveller and
                bus desk operating directly from Hampankatta.
              </p>
            </HeroRevealItem>
          </HeroRevealGroup>
        </div>
      </section>

      {/* 2. Split About Story: Left Layered Photo Composition + Right Original TSM Story & Pill CTA */}
      <section
        aria-labelledby="about-story-heading"
        className="bg-white py-12 sm:py-18 lg:py-20"
      >
        <div className="w-full px-5 sm:px-8 lg:px-14 xl:px-20 2xl:px-28">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left column: 2-photo layered editorial composition */}
            <FadeInSection className="lg:col-span-6">
              <div className="mx-auto w-full max-w-[640px] lg:mx-0">
                <div className="relative pb-12 sm:pb-16">
                  {/* Main photo */}
                  <div className="relative aspect-[4/3] w-[88%] overflow-hidden rounded-2xl bg-mist shadow-[var(--shadow-elevated)] after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:outline after:outline-1 after:-outline-offset-1 after:outline-[oklch(0_0_0/0.1)]">
                    <Image
                      src="/images/destinations/kudroli-gokarnanatheshwara-temple-real.jpg"
                      alt="Kudroli Gokarnanatheshwara Temple courtyard in Mangalore"
                      fill
                      sizes="(max-width: 768px) 90vw, 480px"
                      className="object-cover"
                    />
                  </div>

                  {/* Overlapping secondary photo anchored bottom-right */}
                  <div className="absolute bottom-0 right-0 w-[56%] overflow-hidden rounded-2xl bg-white p-1.5 shadow-[var(--shadow-dock)] sm:w-[54%]">
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:outline after:outline-1 after:-outline-offset-1 after:outline-[oklch(0_0_0/0.1)]">
                      <Image
                        src="/images/destinations/kadri-manjunatha-temple-real.jpg"
                        alt="Kadri Manjunatha Temple clay-tiled roofs and courtyard in Mangalore"
                        fill
                        sizes="(max-width: 768px) 52vw, 290px"
                        className="object-cover"
                      />
                    </div>
                  </div>
                </div>

                {/* Unobstructed location badge neatly below the layered photo stack */}
                <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-border-subtle bg-mist px-4 py-1.5 text-xs font-semibold text-navy-950">
                  <MapPin
                    strokeWidth={2}
                    className="h-3.5 w-3.5 text-brand-red"
                    aria-hidden="true"
                  />
                  <span>Hampankatta office, open 24/7</span>
                </div>
              </div>
            </FadeInSection>

            {/* Right column: Grounded TSM Travels story + Contact Us dark pill CTA */}
            <HeadingReveal className="lg:col-span-6">
              <h2
                id="about-story-heading"
                className="font-heading text-[28px] font-bold leading-[1.18] text-navy-950 sm:text-[36px] lg:text-[40px]"
              >
                A local Mangalore cab desk built around clear fares and punctual
                drivers
              </h2>

              <div className="mt-5 space-y-4 text-base leading-relaxed text-ink-muted">
                <p>
                  <strong className="font-semibold text-ink">
                    {BUSINESS.fullName}
                  </strong>{" "}
                  operates directly from {BUSINESS.addressLine}. When you call
                  or message{" "}
                  <a
                    href={BUSINESS.telHref}
                    className="font-semibold tabular-nums text-navy-800 underline-offset-4 hover:underline"
                  >
                    {BUSINESS.phoneDisplay}
                  </a>
                  , you speak directly with the Mangalore travel desk assigning
                  your car and driver — never a remote automated helpline.
                </p>
                <p>
                  Coastal Karnataka travel has its own daily rhythm: 4:00 AM
                  airport pickups at Bajpe (IXE), hospital and campus runs
                  across Hampankatta, Surathkal, Ullal and Manipal, family
                  temple circuits to Udupi, Dharmasthala, Kukke Subramanya and
                  Kollur, and hill drives up Sampaje Ghat to Coorg, Mysore,
                  Bangalore and Goa.
                </p>
                <p>
                  From a single 4-seater Sedan to an Innova Crysta, 12-seater
                  Tempo Traveller, 22-seat Mini Bus or 49-seat wedding bus, our
                  focus stays practical: clean vehicles, experienced local
                  drivers and clear fare confirmation before your trip begins.
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/contact"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-navy-950 pl-6 pr-5 text-sm font-semibold text-white shadow-[var(--shadow-pill)] transition-colors hover:bg-navy-800 sm:text-base"
                >
                  <span>Contact Us</span>
                  <ArrowUpRight
                    strokeWidth={2}
                    className="h-4 w-4"
                    aria-hidden="true"
                  />
                </Link>

                <TrackedActionLink
                  href={buildWhatsAppUrl(
                    "Hi TSM Travels, I would like to enquire about a cab in Mangalore."
                  )}
                  external
                  eventName="whatsapp_click"
                  eventLocation="about_story"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-whatsapp pl-5 pr-6 text-sm font-semibold text-white transition-opacity hover:opacity-95 sm:text-base"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  <span>WhatsApp Desk</span>
                </TrackedActionLink>
              </div>
            </HeadingReveal>
          </div>
        </div>
      </section>

      {/* 3. Tinted Band: Left-Aligned Heading + 4 Equal Elevated White Feature Cards */}
      <section
        aria-labelledby="about-details-heading"
        className="border-y border-border-subtle bg-mist py-16 sm:py-20"
      >
        <div className="w-full px-5 sm:px-8 lg:px-14 xl:px-20 2xl:px-28">
          <HeadingReveal className="max-w-[54ch]">
            <h2
              id="about-details-heading"
              className="font-heading text-[28px] font-bold leading-[1.18] text-navy-950 sm:text-[36px]"
            >
              Travel with clarity, we handle the drive
            </h2>
          </HeadingReveal>

          <StaggerContainer
            as="ul"
            stagger={0.07}
            className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {CORE_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <StaggerItem
                  key={pillar.title}
                  as="li"
                  y={12}
                  className="flex flex-col rounded-2xl border border-transparent bg-white p-6 shadow-[var(--shadow-card)] transition-[transform,box-shadow] duration-200 [@media(hover:hover)]:hover:-translate-y-0.5 [@media(hover:hover)]:hover:shadow-[var(--shadow-card-hover)]"
                >
                  <span
                    className="inline-flex h-14 w-14 items-center justify-center rounded-xl border border-border-subtle bg-mist/60 text-navy-950"
                    aria-hidden="true"
                  >
                    <Icon strokeWidth={1.75} className="h-6 w-6 text-red-cta" />
                  </span>
                  <h3 className="mt-5 font-heading text-lg font-semibold leading-snug text-navy-950">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                    {pillar.description}
                  </p>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* 4. Centered Heading + Asymmetric Split: 3 Stacked Horizontal Icon Cards Left + Featured Photo & Office Card Right */}
      <section
        aria-labelledby="about-why-choose-heading"
        className="bg-white py-16 sm:py-20"
      >
        <div className="w-full px-5 sm:px-8 lg:px-14 xl:px-20 2xl:px-28">
          <HeadingReveal className="mx-auto max-w-[640px] text-center">
            <h2
              id="about-why-choose-heading"
              className="font-heading text-[28px] font-bold leading-[1.18] text-navy-950 sm:text-[36px]"
            >
              Practical local travel, guided by Mangalore road experience
            </h2>
          </HeadingReveal>

          <div className="mt-12 grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left column (7 cols): 3 stacked horizontal rounded cards with circular dark icon medallions */}
            <StaggerContainer
              as="ul"
              stagger={0.08}
              className="space-y-4 lg:col-span-7"
            >
              {WHY_CHOOSE_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <StaggerItem
                    key={item.title}
                    as="li"
                    y={12}
                    className="flex flex-col gap-4 rounded-2xl border border-navy-950/18 bg-white p-5 shadow-xs transition-[border-color,box-shadow] duration-200 sm:flex-row sm:items-start sm:gap-5 sm:p-6 [@media(hover:hover)]:hover:border-navy-800/45 [@media(hover:hover)]:hover:shadow-[var(--shadow-card)]"
                  >
                    <span
                      className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-navy-950 text-white shadow-xs"
                      aria-hidden="true"
                    >
                      <Icon
                        strokeWidth={1.75}
                        className="h-6 w-6 text-brand-red"
                      />
                    </span>
                    <div>
                      <h3 className="font-heading text-lg font-semibold text-navy-950">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-muted sm:text-[15px]">
                        {item.description}
                      </p>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>

            {/* Right column (5 cols): Real coastal/Western Ghats landmark photo + Hampankatta desk details */}
            <FadeInSection className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-transparent bg-mist shadow-[var(--shadow-elevated)]">
                <div className="relative aspect-[4/3] w-full overflow-hidden after:pointer-events-none after:absolute after:inset-0 after:outline after:outline-1 after:-outline-offset-1 after:outline-[oklch(0_0_0/0.1)]">
                  <Image
                    src="/images/destinations/coorg-abbey-falls-real.jpg"
                    alt="Abbey Falls in Madikeri, Coorg — a popular outstation cab route from Mangalore"
                    fill
                    sizes="(max-width: 1024px) 100vw, 460px"
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-heading text-base font-bold text-navy-950">
                    Visit or call our Hampankatta desk
                  </h3>
                  <dl className="mt-3.5 space-y-2.5 text-sm">
                    <div className="flex items-start gap-2.5 text-ink-muted">
                      <MapPin
                        strokeWidth={1.85}
                        className="mt-0.5 h-4 w-4 shrink-0 text-red-cta"
                        aria-hidden="true"
                      />
                      <span>{BUSINESS.addressLine}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Phone
                        strokeWidth={1.85}
                        className="h-4 w-4 shrink-0 text-red-cta"
                        aria-hidden="true"
                      />
                      <a
                        href={BUSINESS.telHref}
                        className="font-semibold tabular-nums text-navy-800 hover:underline"
                      >
                        {BUSINESS.phoneDisplay}
                      </a>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Mail
                        strokeWidth={1.85}
                        className="h-4 w-4 shrink-0 text-red-cta"
                        aria-hidden="true"
                      />
                      <a
                        href={BUSINESS.emailHref}
                        className="break-all text-ink-muted hover:text-navy-800 hover:underline"
                      >
                        {BUSINESS.email}
                      </a>
                    </div>
                  </dl>
                </div>
              </div>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* 5. Full-Width Dark Navy Visual Feature Band (Reference dark banner + 4 verified factual metrics) */}
      <section
        aria-labelledby="about-dark-banner-heading"
        className="relative overflow-hidden bg-navy-950 py-16 text-white sm:py-20"
      >
        <Image
          src="/images/destinations/udupi-sri-krishna-matha-real.jpg"
          alt="Udupi Sri Krishna Matha entrance along the coastal Karnataka temple circuit"
          fill
          sizes="100vw"
          className="object-cover object-center opacity-20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-navy-950/95 via-navy-950/88 to-navy-800/80"
        />

        <div className="relative z-10 w-full px-5 sm:px-8 lg:px-14 xl:px-20 2xl:px-28">
          <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left / Top-Left Display Headline + Direct Actions */}
            <HeadingReveal className="lg:col-span-6">
              <h2
                id="about-dark-banner-heading"
                className="font-heading text-[30px] font-bold leading-[1.15] text-white sm:text-[40px]"
              >
                From Mangalore Airport to coastal temples and Coorg hills
              </h2>
              <p className="mt-3 max-w-[50ch] text-base leading-relaxed text-white/85">
                Tell us your date, pickup area and group size. We confirm the
                right vehicle and fare directly on call or WhatsApp before your
                trip starts.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <TrackedActionLink
                  href={BUSINESS.telHref}
                  eventName="call_click"
                  eventLocation="about_dark_banner"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-red-cta pl-5 pr-6 text-sm font-semibold text-white transition-colors hover:bg-brand-red sm:text-base"
                >
                  <Phone strokeWidth={2} className="h-4 w-4" aria-hidden="true" />
                  <span className="tabular-nums">
                    Call {BUSINESS.phoneDisplay}
                  </span>
                </TrackedActionLink>
                <TrackedActionLink
                  href={buildWhatsAppUrl(
                    "Hi TSM Travels, please share the cab fare for my Mangalore trip."
                  )}
                  external
                  eventName="whatsapp_click"
                  eventLocation="about_dark_banner"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-whatsapp pl-5 pr-6 text-sm font-semibold text-white transition-opacity hover:opacity-95 sm:text-base"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  <span>Ask Fare on WhatsApp</span>
                </TrackedActionLink>
              </div>
            </HeadingReveal>

            {/* Right / Bottom-Right 4 Verified Factual Highlights (zero invented numbers) */}
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold text-white/70">
                TSM Travels at a glance
              </p>
              <StaggerContainer
                as="dl"
                stagger={0.07}
                className="mt-4 grid grid-cols-2 gap-6 border-t border-white/15 pt-6 sm:grid-cols-4"
              >
                {REAL_FACTS_BAR.map((stat) => (
                  <StaggerItem key={stat.label} y={10}>
                    <dd className="whitespace-nowrap font-heading text-2xl font-bold tabular-nums text-white sm:text-[26px]">
                      {stat.value}
                    </dd>
                    <dt className="mt-1 text-xs leading-snug text-white/75 sm:text-sm">
                      {stat.label}
                    </dt>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Clean Quick-Explore Services & Routes Strip + Wikimedia Photo Credits */}
      <section
        aria-label="Explore TSM Travels services and routes"
        className="border-t border-border-subtle bg-white py-10 sm:py-12"
      >
        <div className="w-full px-5 sm:px-8 lg:px-14 xl:px-20 2xl:px-28">
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {QUICK_EXPLORE_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-border-subtle bg-mist/60 px-4 text-xs font-semibold text-navy-950 transition-colors hover:border-navy-800 hover:bg-navy-950 hover:text-white sm:text-sm"
              >
                <span>{item.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            ))}
          </div>

          <p className="mt-6 text-center text-[11px] text-ink-muted">
            Landmark photos via Wikimedia Commons (CC BY-SA):{" "}
            <a
              href="https://commons.wikimedia.org/wiki/File:Bekal_Fort,_Kerala.jpg"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-border-subtle underline-offset-2 hover:text-navy-800"
            >
              Shafeeq Rahman
            </a>
            ,{" "}
            <a
              href="https://commons.wikimedia.org/wiki/File:Gokarnanatheshwara_Temple_in_Kudroli.jpg"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-border-subtle underline-offset-2 hover:text-navy-800"
            >
              Laxminarasimh
            </a>
            ,{" "}
            <a
              href="https://commons.wikimedia.org/wiki/File:Kadri_Manjunatha_Temple.jpg"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-border-subtle underline-offset-2 hover:text-navy-800"
            >
              Yakshitha
            </a>
            ,{" "}
            <a
              href="https://commons.wikimedia.org/wiki/File:Abbey_Falls_in_Madikeri_,_Coorg.jpg"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-border-subtle underline-offset-2 hover:text-navy-800"
            >
              Ashwinstein
            </a>
            ,{" "}
            <a
              href="https://commons.wikimedia.org/wiki/File:Udupi_Sri_krishna_temple_01.jpg"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-border-subtle underline-offset-2 hover:text-navy-800"
            >
              Avinashisonline
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
