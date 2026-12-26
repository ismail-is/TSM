import type { Metadata } from "next";
import Link from "next/link";
import { BUSINESS } from "@/data/business";
import {
  buildBreadcrumbSchema,
  buildLocalBusinessSchema,
} from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy policy for TSM Travels (taxiservicesmangalore.in). Learn how booking details shared by phone, WhatsApp or email are handled.",
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Privacy Policy", path: "/privacy" },
  ];

  return (
    <>
      <JsonLd data={buildLocalBusinessSchema("/privacy")} />
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />

      <section className="bg-navy-950 text-white">
        <div className="w-full px-5 py-10 sm:px-8 sm:py-12 lg:px-14 xl:px-20 2xl:px-28">
          <Breadcrumbs items={breadcrumbs} dark />
          <h1 className="font-heading text-[30px] font-bold leading-[1.18] text-white sm:text-[38px]">
            Privacy Policy
          </h1>
          <p className="mt-3 max-w-[680px] text-base text-white/85">
            Plain explanation of how {BUSINESS.fullName} handles enquiry and
            booking details on {BUSINESS.domain}.
          </p>
        </div>
      </section>

      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-[820px] space-y-8 px-4 sm:px-6 lg:px-8">
          <div>
            <h2 className="font-heading text-xl font-bold text-ink sm:text-2xl">
              1. Who We Are
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-ink-muted">
              This website ({BUSINESS.domain}) is operated by{" "}
              {BUSINESS.fullName}, located at {BUSINESS.addressLine}. You can
              reach us at {BUSINESS.phoneDisplay} or{" "}
              <a
                href={BUSINESS.emailHref}
                className="font-medium text-navy-800 underline-offset-4 hover:underline"
              >
                {BUSINESS.email}
              </a>
              .
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-bold text-ink sm:text-2xl">
              2. No Accounts &amp; No Online Card Storage
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-ink-muted">
              This website does not require you to create an account, log in or
              enter credit/debit card details online. When you fill in the quick
              booking form on this site, your browser prepares a pre-filled
              WhatsApp message containing your trip details (trip type, pickup
              area, drop destination, travel date, time, passenger count and
              preferred vehicle) so you can send it directly to our official
              WhatsApp desk at {BUSINESS.phoneDisplay}. We do not store form
              entries in a website database.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-bold text-ink sm:text-2xl">
              3. How We Use Details You Share for a Booking
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-ink-muted">
              When you call, message on WhatsApp or email us to arrange a cab,
              Tempo Traveller or bus in Mangalore, we use your name, contact
              number, pickup/drop locations and flight or travel timing strictly
              to quote your fare, assign a driver and coordinate your journey.
              We share your pickup details and contact number only with the
              assigned driver handling your trip. We do not sell, rent or trade
              customer phone numbers or addresses to third-party marketers.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-bold text-ink sm:text-2xl">
              4. Third-Party Services Used on This Site
            </h2>
            <ul className="mt-2.5 list-disc space-y-2 pl-5 text-base leading-relaxed text-ink-muted">
              <li>
                <strong>WhatsApp:</strong> Tapping any WhatsApp button opens
                WhatsApp ({BUSINESS.whatsappUrl}), where communication is
                covered by WhatsApp&apos;s own privacy policy.
              </li>
              <li>
                <strong>Google Maps:</strong> Our office location map loads only
                when you explicitly click &ldquo;Load Google Map&rdquo; or open
                the external Google Maps link.
              </li>
              <li>
                <strong>Basic Website Analytics:</strong> If enabled by the site
                owner, aggregated analytics may record anonymised page views and
                button clicks (such as Call, WhatsApp and enquiry clicks) to
                help improve the website.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-heading text-xl font-bold text-ink sm:text-2xl">
              5. Cookies, Booking Records, Security &amp; Retention
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-ink-muted">
              This website does not set login cookies or advertising retargeting
              cookies. Standard browser requests and optional privacy-friendly
              analytics may log basic technical metrics (such as page URL and
              device screen size) to keep the site fast and reliable on mobile
              connections.
            </p>
            <p className="mt-2.5 text-base leading-relaxed text-ink-muted">
              Our travel desk keeps basic booking logs (such as pickup date,
              route, vehicle assigned and billing receipts) only as long as
              needed to deliver your trip, answer follow-up billing queries and
              meet standard Indian tax and transport record requirements. We
              restrict booking contact numbers to the office desk and the
              driver operating your vehicle so your phone number and home or
              hotel address stay private.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-bold text-ink sm:text-2xl">
              6. Questions, Updates or Data Deletion Requests
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-ink-muted">
              We may update this privacy policy if our website tools or legal
              requirements change, and the latest version will always be
              published at {BUSINESS.domain}/privacy. If you have any question
              about how your booking information is handled, or wish to request
              deletion of past trip correspondence held by our desk, please
              email{" "}
              <a
                href={BUSINESS.emailHref}
                className="font-medium text-navy-800 underline-offset-4 hover:underline"
              >
                {BUSINESS.email}
              </a>{" "}
              or call {BUSINESS.phoneDisplay}. You can also return to our{" "}
              <Link
                href="/contact"
                className="font-medium text-navy-800 underline-offset-4 hover:underline"
              >
                Contact page
              </Link>{" "}
              for our Hampankatta office details.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
