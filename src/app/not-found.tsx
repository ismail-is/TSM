import Link from "next/link";
import { Phone } from "lucide-react";
import { BUSINESS, buildWhatsAppUrl } from "@/data/business";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export default function NotFound() {
  return (
    <section className="bg-mist py-20 sm:py-28">
      <div className="mx-auto max-w-[680px] px-4 text-center sm:px-6">
        <p className="font-heading text-sm font-semibold text-red-cta">
          Error 404
        </p>
        <h1 className="mt-3 font-heading text-3xl font-bold text-ink sm:text-4xl">
          This page could not be found
        </h1>
        <p className="mt-3 text-base text-ink-muted">
          The page you looked for may have moved. You can head back to our Home
          page, browse our Mangalore cab fleet, or call our 24/7 desk directly.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-navy-950 px-5 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
          >
            Go to Home
          </Link>
          <a
            href={BUSINESS.telHref}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-red-cta px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-red"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>Call {BUSINESS.phoneDisplay}</span>
          </a>
          <a
            href={buildWhatsAppUrl("Hi TSM Travels, I need a cab in Mangalore.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-whatsapp px-5 text-sm font-semibold text-white transition-opacity hover:opacity-95"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
