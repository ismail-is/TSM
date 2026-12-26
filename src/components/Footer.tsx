import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ChevronDown,
  Clock,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { InstagramIcon } from "@/components/InstagramIcon";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { BUSINESS, buildWhatsAppUrl } from "@/data/business";
import { LogoSwoosh } from "@/components/motion/LogoSwoosh";
import { TrackedActionLink } from "@/components/motion/TrackedActionLink";

const SERVICE_LINKS = [
  { label: "Mangalore Airport Taxi (IXE)", href: "/airport-taxi-mangalore" },
  { label: "Outstation Taxi Mangalore", href: "/outstation-taxi-mangalore" },
  { label: "Innova & Innova Crysta Cabs", href: "/innova-cab-mangalore" },
  { label: "Tempo Traveller (12 Seats)", href: "/tempo-traveller-mangalore" },
  { label: "Mini Bus & Bus Hire", href: "/mini-bus-hire-mangalore" },
  { label: "Wedding Car Rental", href: "/wedding-car-rental-mangalore" },
];

const ROUTE_LINKS = [
  { label: "Mangalore to Coorg Taxi", href: "/mangalore-to-coorg-taxi" },
  { label: "Mangalore to Udupi Taxi", href: "/mangalore-to-udupi-taxi" },
  {
    label: "Mangalore to Dharmasthala Taxi",
    href: "/mangalore-to-dharmasthala-taxi",
  },
  {
    label: "Mangalore to Kukke Subramanya Taxi",
    href: "/mangalore-to-kukke-subramanya-taxi",
  },
];

const COMPANY_LINKS = [
  { label: "Home", href: "/" },
  { label: "About TSM Travels", href: "/about" },
  { label: "Contact & Hampankatta Office", href: "/contact" },
];

const FOOTER_LINK_CLASS =
  "inline-flex min-h-[44px] items-center text-[15px] leading-snug text-white/80 transition-[color,transform] duration-200 hover:text-white [@media(hover:hover)]:hover:translate-x-1 motion-reduce:transition-none motion-reduce:hover:translate-x-0 focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

function ColumnHeading({ title }: { title: string }) {
  return (
    <div>
      <h2 className="font-heading text-base font-semibold tracking-tight text-white">
        {title}
      </h2>
      <span
        aria-hidden="true"
        className="mt-2 block h-[2px] w-8 rounded-full bg-brand-red"
      />
    </div>
  );
}

function ServicesList() {
  return (
    <nav aria-label="Taxi services">
      <ul className="space-y-0.5">
        {SERVICE_LINKS.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className={FOOTER_LINK_CLASS}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function RoutesList() {
  return (
    <nav aria-label="Popular routes">
      <ul className="space-y-0.5">
        {ROUTE_LINKS.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className={FOOTER_LINK_CLASS}>
              {link.label}
            </Link>
          </li>
        ))}
        <li className="pt-1">
          <Link
            href="/fleet"
            className="inline-flex min-h-[44px] items-center gap-1.5 text-[15px] font-semibold text-white transition-[color,transform] duration-200 hover:text-white [@media(hover:hover)]:hover:translate-x-1 motion-reduce:transition-none motion-reduce:hover:translate-x-0 focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <span>View full vehicle fleet</span>
            <ArrowRight
              strokeWidth={1.75}
              className="h-4 w-4 shrink-0 text-brand-red"
              aria-hidden="true"
            />
          </Link>
        </li>
      </ul>
    </nav>
  );
}

function CompanyAndContactContent() {
  return (
    <div className="space-y-4">
      <nav aria-label="Company links">
        <ul className="space-y-0.5">
          {COMPANY_LINKS.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className={FOOTER_LINK_CLASS}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <address className="not-italic border-t border-white/12 pt-4">
        <ul className="space-y-2 text-[15px] leading-snug text-white/80">
          <li>
            <a
              href={BUSINESS.googleMapsOpenUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-h-[44px] items-start gap-3 py-1 transition-colors hover:text-white focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <MapPin
                strokeWidth={1.75}
                className="mt-[3px] h-4 w-4 shrink-0 text-brand-red"
                aria-hidden="true"
              />
              <span className="underline-offset-4 group-hover:underline">
                {BUSINESS.addressLine}
              </span>
            </a>
          </li>
          <li>
            <a
              href={BUSINESS.telHref}
              className="group flex min-h-[44px] items-start gap-3 py-1.5 font-medium tabular-nums text-white/90 transition-colors hover:text-white focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Phone
                strokeWidth={1.75}
                className="mt-[3px] h-4 w-4 shrink-0 text-brand-red"
                aria-hidden="true"
              />
              <span className="underline-offset-4 group-hover:underline">
                {BUSINESS.phoneDisplay}
              </span>
            </a>
          </li>
          <li>
            <a
              href={BUSINESS.emailHref}
              className="group flex min-h-[44px] items-start gap-3 py-1.5 text-white/80 transition-colors hover:text-white focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Mail
                strokeWidth={1.75}
                className="mt-[3px] h-4 w-4 shrink-0 text-brand-red"
                aria-hidden="true"
              />
              <span className="break-words underline-offset-4 group-hover:underline">
                {BUSINESS.email}
              </span>
            </a>
          </li>
        </ul>
      </address>
    </div>
  );
}

export function Footer() {
  const footerWaUrl = buildWhatsAppUrl(
    "Hi TSM Travels, I need a cab in Mangalore. Please share the fare."
  );

  return (
    <footer className="bg-navy-950 text-white">
      {/* Thin red & white logo swoosh with tight vertical breathing room */}
      <div className="w-full px-5 pt-4 sm:px-8 lg:px-14 xl:px-20 2xl:px-28">
        <LogoSwoosh compact />
      </div>

      {/* Main container — extra bottom padding on mobile so sticky Call/WhatsApp bar covers nothing */}
      <div className="w-full px-5 pb-28 pt-6 sm:px-8 md:pb-10 lg:px-14 xl:px-20 2xl:px-28">
        {/* 1. Clear Booking Banner */}
        <div className="rounded-2xl border border-white/12 bg-[#041447] p-6 sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="font-heading text-2xl font-bold tracking-tight text-white sm:text-[28px]">
                Need a taxi in Mangalore?
              </h2>
              <p className="mt-2 inline-flex items-center gap-2 text-[15px] text-white/85">
                <Clock
                  strokeWidth={1.75}
                  className="h-4 w-4 shrink-0 text-brand-red"
                  aria-hidden="true"
                />
                <span>Bookings open {BUSINESS.availability}</span>
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <TrackedActionLink
                href={BUSINESS.telHref}
                eventName="call_click"
                eventLocation="footer_banner"
                eventLabel={BUSINESS.phoneDisplay}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-red-cta px-6 text-[15px] font-semibold text-white transition-colors hover:bg-brand-red focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
              >
                <Phone
                  strokeWidth={1.75}
                  className="h-4 w-4 shrink-0"
                  aria-hidden="true"
                />
                <span className="tabular-nums">
                  Call {BUSINESS.phoneDisplay}
                </span>
              </TrackedActionLink>

              <TrackedActionLink
                href={footerWaUrl}
                external
                eventName="whatsapp_click"
                eventLocation="footer_banner"
                eventLabel="Footer WhatsApp"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-whatsapp px-6 text-[15px] font-semibold text-white transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
              >
                <WhatsAppIcon className="h-[18px] w-[18px] shrink-0" />
                <span>WhatsApp</span>
              </TrackedActionLink>
            </div>
          </div>
        </div>

        {/* 2. Main Grid: Brand + 3 Link/Contact Columns */}
        <div className="mt-10">
          {/* Desktop (4 cols) & Tablet (2 cols) */}
          <div className="hidden md:grid md:grid-cols-2 md:gap-x-8 md:gap-y-10 lg:grid-cols-[1.15fr_1fr_1.05fr_1.2fr] lg:gap-8">
            {/* Column 1: Brand */}
            <div>
              <Link
                href="/"
                aria-label="TSM Travels Home"
                className="inline-block rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <Image
                  src={BUSINESS.logo.src}
                  alt={BUSINESS.logo.alt}
                  width={BUSINESS.logo.width}
                  height={BUSINESS.logo.height}
                  className="h-16 w-auto object-contain lg:h-[72px]"
                />
              </Link>

              <p className="mt-4 font-heading text-base font-semibold text-white">
                {BUSINESS.fullName}
              </p>

              <p className="mt-2 max-w-[30ch] text-[15px] leading-relaxed text-white/80">
                Local cabs, Mangalore Airport (IXE) pickups, outstation trips
                and group tours with experienced drivers.
              </p>

              <a
                href={BUSINESS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-[44px] items-center gap-2.5 text-[15px] text-white/85 transition-[color,transform] duration-200 hover:text-white [@media(hover:hover)]:hover:translate-x-1 motion-reduce:transition-none motion-reduce:hover:translate-x-0 focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <InstagramIcon className="h-4 w-4 shrink-0 text-brand-red" />
                <span>{BUSINESS.instagramHandle}</span>
              </a>
            </div>

            {/* Column 2: Services */}
            <div>
              <ColumnHeading title="Services" />
              <div className="mt-4">
                <ServicesList />
              </div>
            </div>

            {/* Column 3: Popular Routes */}
            <div>
              <ColumnHeading title="Popular Routes" />
              <div className="mt-4">
                <RoutesList />
              </div>
            </div>

            {/* Column 4: Company + Contact */}
            <div>
              <ColumnHeading title="Company & Contact" />
              <div className="mt-4">
                <CompanyAndContactContent />
              </div>
            </div>
          </div>

          {/* Mobile (< md): Single-column Brand + SEO-friendly native <details> accordions */}
          <div className="md:hidden">
            {/* Brand block */}
            <div className="pb-6">
              <Link
                href="/"
                aria-label="TSM Travels Home"
                className="inline-block rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <Image
                  src={BUSINESS.logo.src}
                  alt={BUSINESS.logo.alt}
                  width={BUSINESS.logo.width}
                  height={BUSINESS.logo.height}
                  className="h-16 w-auto object-contain"
                />
              </Link>

              <p className="mt-4 font-heading text-base font-semibold text-white">
                {BUSINESS.fullName}
              </p>

              <p className="mt-2 text-[15px] leading-relaxed text-white/80">
                Local cabs, Mangalore Airport (IXE) pickups, outstation trips
                and group tours with experienced drivers.
              </p>

              <a
                href={BUSINESS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex min-h-[44px] items-center gap-2.5 text-[15px] text-white/85 hover:text-white focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <InstagramIcon className="h-4 w-4 shrink-0 text-brand-red" />
                <span>{BUSINESS.instagramHandle}</span>
              </a>
            </div>

            {/* Accordion 1: Services */}
            <details className="group border-t border-white/14">
              <summary className="flex min-h-[52px] cursor-pointer list-none items-center justify-between gap-4 py-3 font-heading text-base font-semibold text-white focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white [&::-webkit-details-marker]:hidden">
                <span className="flex flex-col">
                  <span>Services</span>
                  <span
                    aria-hidden="true"
                    className="mt-1.5 block h-[2px] w-7 rounded-full bg-brand-red"
                  />
                </span>
                <ChevronDown
                  strokeWidth={1.75}
                  className="h-5 w-5 shrink-0 text-white/75 transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none"
                  aria-hidden="true"
                />
              </summary>
              <div className="pb-4">
                <ServicesList />
              </div>
            </details>

            {/* Accordion 2: Popular Routes */}
            <details className="group border-t border-white/14">
              <summary className="flex min-h-[52px] cursor-pointer list-none items-center justify-between gap-4 py-3 font-heading text-base font-semibold text-white focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white [&::-webkit-details-marker]:hidden">
                <span className="flex flex-col">
                  <span>Popular Routes</span>
                  <span
                    aria-hidden="true"
                    className="mt-1.5 block h-[2px] w-7 rounded-full bg-brand-red"
                  />
                </span>
                <ChevronDown
                  strokeWidth={1.75}
                  className="h-5 w-5 shrink-0 text-white/75 transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none"
                  aria-hidden="true"
                />
              </summary>
              <div className="pb-4">
                <RoutesList />
              </div>
            </details>

            {/* Accordion 3: Company & Contact */}
            <details className="group border-y border-white/14">
              <summary className="flex min-h-[52px] cursor-pointer list-none items-center justify-between gap-4 py-3 font-heading text-base font-semibold text-white focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white [&::-webkit-details-marker]:hidden">
                <span className="flex flex-col">
                  <span>Company &amp; Contact</span>
                  <span
                    aria-hidden="true"
                    className="mt-1.5 block h-[2px] w-7 rounded-full bg-brand-red"
                  />
                </span>
                <ChevronDown
                  strokeWidth={1.75}
                  className="h-5 w-5 shrink-0 text-white/75 transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none"
                  aria-hidden="true"
                />
              </summary>
              <div className="pb-4">
                <CompanyAndContactContent />
              </div>
            </details>
          </div>
        </div>

        {/* 3. Clean Bottom Bar: Copyright left, Privacy Policy right — cleared from floating dock on desktop */}
        <div className="mt-8 flex flex-col gap-2 border-t border-white/14 pt-6 text-sm text-white/75 sm:flex-row sm:items-center sm:justify-between md:pr-20">
          <p>
            © {new Date().getFullYear()} {BUSINESS.fullName}. All rights
            reserved.
          </p>
          <Link
            href="/privacy"
            className="inline-flex min-h-[44px] w-fit items-center text-[15px] text-white/80 transition-[color,transform] duration-200 hover:text-white [@media(hover:hover)]:hover:translate-x-1 motion-reduce:transition-none motion-reduce:hover:translate-x-0 focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
