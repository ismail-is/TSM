import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { BUSINESS, buildWhatsAppUrl } from "@/data/business";
import { FadeInSection } from "@/components/motion/FadeInSection";
import { TrackedActionLink } from "@/components/motion/TrackedActionLink";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

/**
 * Traviu Band 10: Dual side-by-side rounded visual CTA cards sitting cleanly above the dark navy footer.
 * Left: Deep Brand Navy card (Airport & Local Cabs).
 * Right: Brand Red card (Outstation, Temple & Group Tours).
 */
export function FooterCtaBanner() {
  return (
    <section
      aria-label="Direct Mangalore taxi booking actions"
      className="bg-white pb-14 pt-4 sm:pb-18"
    >
      <FadeInSection className="w-full px-5 sm:px-8 lg:px-14 xl:px-20 2xl:px-28">
        <div className="grid gap-5 lg:grid-cols-2">
          {/* Left Card: Deep Royal Navy — Airport & City Cabs */}
          <div className="tsm-bg-navy-sheen group relative flex flex-col justify-between gap-4 overflow-hidden rounded-2xl p-5 text-white shadow-[var(--shadow-elevated)] sm:min-h-[200px] sm:flex-row sm:items-center sm:p-7">
            <div className="relative z-10 sm:max-w-[60%]">
              <h2 className="font-heading text-xl font-bold leading-snug text-white sm:text-2xl">
                Need a Bajpe Airport (IXE) pickup?
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-white/85 sm:text-sm">
                Direct 24/7 pickups and drops across Mangalore, Surathkal and
                Manipal.
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                <TrackedActionLink
                  href={BUSINESS.telHref}
                  eventName="call_click"
                  eventLocation="dual_cta_left"
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-red-cta pl-4 pr-4.5 text-xs font-semibold text-white transition-colors hover:bg-brand-red sm:text-sm"
                >
                  <Phone strokeWidth={2} className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Call now</span>
                </TrackedActionLink>
                <Link
                  href="/airport-taxi-mangalore"
                  className="inline-flex min-h-[42px] items-center gap-1 rounded-full bg-white/12 px-3.5 text-xs font-semibold text-white transition-colors hover:bg-white/20"
                >
                  <span>Airport taxi info</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="relative z-10 h-[160px] w-full shrink-0 overflow-hidden rounded-xl border-2 border-white/20 bg-navy-950/40 shadow-md sm:h-[156px] sm:w-[38%]">
              <Image
                src="/images/cars/10.jpeg"
                alt="TSM Travels white sedan cab for Mangalore Airport pickup"
                fill
                sizes="220px"
                className="object-cover transition-transform duration-300 [@media(hover:hover)]:group-hover:scale-105"
              />
            </div>
          </div>

          {/* Right Card: Brand Red — Outstation, Temple & Group Tours */}
          <div className="group relative flex flex-col justify-between gap-4 overflow-hidden rounded-2xl bg-red-cta bg-gradient-to-br from-red-cta to-[#A8090D] p-5 text-white shadow-[var(--shadow-elevated)] sm:min-h-[200px] sm:flex-row sm:items-center sm:p-7">
            <div className="relative z-10 sm:max-w-[60%]">
              <h2 className="font-heading text-xl font-bold leading-snug text-white sm:text-2xl">
                Planning a temple or Coorg trip?
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-white/90 sm:text-sm">
                Innova Crysta, Ertiga, 12-seat Tempo Traveller and 22 to 49-seat
                buses with a local driver.
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                <TrackedActionLink
                  href={buildWhatsAppUrl(
                    "Hi TSM Travels, I want to book an outstation or tour cab from Mangalore. Please share the fare."
                  )}
                  external
                  eventName="whatsapp_click"
                  eventLocation="dual_cta_right"
                  className="inline-flex min-h-[42px] shrink-0 whitespace-nowrap items-center gap-1.5 rounded-full bg-whatsapp px-4 text-xs font-semibold text-white shadow-xs transition-opacity hover:opacity-95 sm:text-[13px]"
                >
                  <WhatsAppIcon className="h-3.5 w-3.5 shrink-0" />
                  <span>WhatsApp fare</span>
                </TrackedActionLink>
                <Link
                  href="/outstation-taxi-mangalore"
                  className="inline-flex min-h-[42px] shrink-0 whitespace-nowrap items-center gap-1 rounded-full bg-white px-3.5 text-xs font-semibold text-navy-950 transition-colors hover:bg-mist sm:text-[13px]"
                >
                  <span>See routes</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="relative z-10 h-[160px] w-full shrink-0 overflow-hidden rounded-xl border-2 border-white/25 bg-navy-950/30 shadow-md sm:h-[156px] sm:w-[38%]">
              <Image
                src="/images/cars/26.jpeg"
                alt="TSM Travels 12-seater Tempo Traveller for outstation tours from Mangalore"
                fill
                sizes="220px"
                className="object-cover transition-transform duration-300 [@media(hover:hover)]:group-hover:scale-105"
              />
            </div>
          </div>
        </div>
      </FadeInSection>
    </section>
  );
}
