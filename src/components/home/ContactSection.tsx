import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { InstagramIcon } from "@/components/InstagramIcon";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { BUSINESS, buildWhatsAppUrl } from "@/data/business";
import { FadeInSection } from "@/components/motion/FadeInSection";
import { TrackedActionLink } from "@/components/motion/TrackedActionLink";
import { MapEmbed } from "@/components/MapEmbed";

export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-white py-14 sm:py-18"
    >
      <FadeInSection className="w-full px-5 sm:px-8 lg:px-14 xl:px-20 2xl:px-28">
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Contact details */}
          <div className="lg:col-span-5">
            <h2
              id="contact-heading"
              className="font-heading text-2xl font-bold text-ink sm:text-[32px]"
            >
              Contact TSM Travels
            </h2>
            <p className="mt-2 max-w-[48ch] text-base text-ink-muted">
              Call or WhatsApp any time of day or night, or visit our travel
              desk in Hampankatta.
            </p>

            <dl className="mt-6 space-y-4 text-sm sm:text-base">
              <div className="flex items-start gap-3.5">
                <span
                  className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-mist text-red-cta"
                  aria-hidden="true"
                >
                  <MapPin strokeWidth={1.85} className="h-4 w-4" />
                </span>
                <div>
                  <dt className="font-heading font-semibold text-ink">
                    Office Address
                  </dt>
                  <dd className="mt-0.5 text-ink-muted">
                    {BUSINESS.addressLine}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span
                  className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-mist text-red-cta"
                  aria-hidden="true"
                >
                  <Phone strokeWidth={1.85} className="h-4 w-4" />
                </span>
                <div>
                  <dt className="font-heading font-semibold text-ink">
                    Phone &amp; WhatsApp
                  </dt>
                  <dd className="mt-0.5">
                    <a
                      href={BUSINESS.telHref}
                      className="font-semibold tabular-nums text-navy-800 underline-offset-4 hover:underline"
                    >
                      {BUSINESS.phoneDisplay}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span
                  className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-mist text-red-cta"
                  aria-hidden="true"
                >
                  <Mail strokeWidth={1.85} className="h-4 w-4" />
                </span>
                <div>
                  <dt className="font-heading font-semibold text-ink">Email</dt>
                  <dd className="mt-0.5">
                    <a
                      href={BUSINESS.emailHref}
                      className="break-all text-navy-800 underline-offset-4 hover:underline"
                    >
                      {BUSINESS.email}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span
                  className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-mist text-red-cta"
                  aria-hidden="true"
                >
                  <InstagramIcon className="h-4 w-4" />
                </span>
                <div>
                  <dt className="font-heading font-semibold text-ink">
                    Instagram
                  </dt>
                  <dd className="mt-0.5">
                    <a
                      href={BUSINESS.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-navy-800 underline-offset-4 hover:underline"
                    >
                      {BUSINESS.instagramHandle}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span
                  className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-mist text-red-cta"
                  aria-hidden="true"
                >
                  <Clock strokeWidth={1.85} className="h-4 w-4" />
                </span>
                <div>
                  <dt className="font-heading font-semibold text-ink">
                    Availability
                  </dt>
                  <dd className="mt-0.5 text-ink-muted">
                    Open {BUSINESS.availability} for calls and WhatsApp bookings
                  </dd>
                </div>
              </div>
            </dl>

            <div className="mt-7 flex flex-wrap gap-3">
              <TrackedActionLink
                href={BUSINESS.telHref}
                eventName="call_click"
                eventLocation="contact_section"
                eventLabel="Call TSM Travels"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-red-cta pl-4 pr-5 text-sm font-semibold text-white transition-colors hover:bg-brand-red"
              >
                <Phone strokeWidth={2} className="h-4 w-4" aria-hidden="true" />
                <span className="tabular-nums">Call {BUSINESS.phoneDisplay}</span>
              </TrackedActionLink>

              <TrackedActionLink
                href={buildWhatsAppUrl(
                  "Hi TSM Travels, I want to book a cab in Mangalore."
                )}
                external
                eventName="whatsapp_click"
                eventLocation="contact_section"
                eventLabel="WhatsApp TSM Travels"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-whatsapp pl-4 pr-5 text-sm font-semibold text-white transition-opacity hover:opacity-95"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>WhatsApp Now</span>
              </TrackedActionLink>
            </div>
          </div>

          {/* Click-to-load Google Map */}
          <div className="lg:col-span-7">
            <MapEmbed />
          </div>
        </div>
      </FadeInSection>
    </section>
  );
}
