import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";

/**
 * High-contrast 3-card service highlight strip directly below the hero booking bar.
 * Rendered as pure Server Component markup (zero client opacity:0 gating) so all 3 cards
 * are immediately visible on every screen, scroll position, and connection speed.
 */
export function TopHighlightsStrip() {
  return (
    <section
      aria-label="TSM Travels key service highlights"
      className="relative z-10 bg-white py-6 sm:py-8"
    >
      <div className="w-full px-5 sm:px-8 lg:px-14 xl:px-20 2xl:px-28">
        <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 lg:grid-cols-3">
          {/* Card 1: Direct Point-to-Point Drops */}
          <article className="group relative flex h-full min-h-[224px] flex-col justify-between overflow-hidden rounded-2xl bg-navy-950 p-5 text-white shadow-[var(--shadow-card)] transition-[transform,box-shadow] duration-200 [@media(hover:hover)]:hover:-translate-y-0.5 [@media(hover:hover)]:hover:shadow-[var(--shadow-card-hover)] sm:p-6">
            <Image
              src="/images/destinations/bekal-fort-kasaragod-real.jpg"
              alt="Direct coastal drop routes from Mangalore to Bekal, Udupi and Bajpe Airport"
              fill
              decoding="async"
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover object-center transition-transform duration-300 [@media(hover:hover)]:group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-navy-950/92 via-navy-950/74 to-navy-950/48"
            />

            {/* Signature circular accent badge top-right */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-4 -top-4 flex h-24 w-24 flex-col items-center justify-center rounded-full bg-red-cta pr-2 pt-3 text-center text-white shadow-[0_8px_22px_oklch(0_0_0/0.3)] sm:h-26 sm:w-26"
            >
              <span className="font-heading text-lg font-bold leading-none tabular-nums sm:text-xl">
                24/7
              </span>
              <span className="mt-0.5 text-[10px] font-semibold leading-tight text-white/95 sm:text-[11px]">
                Direct Drop
              </span>
            </div>

            <div className="relative z-10 pr-20 sm:pr-24">
              <p className="text-xs font-semibold text-white/85">
                IXE Airport &amp; Outstation
              </p>
              <h2 className="mt-1.5 text-balance font-heading text-xl font-bold leading-snug text-white sm:text-[22px]">
                Direct Point-to-Point Drops
              </h2>
              <p className="mt-1.5 max-w-[30ch] text-xs leading-relaxed text-white/86 sm:text-[13px]">
                Bajpe Airport, Manipal, Udupi, Bekal &amp; Coorg one-way cabs.
              </p>
            </div>

            <div className="relative z-10 mt-5 flex justify-start sm:justify-end">
              <Link
                href="/airport-taxi-mangalore"
                className="inline-flex min-h-[42px] items-center gap-1.5 whitespace-nowrap rounded-full bg-red-cta pl-4 pr-3.5 text-xs font-semibold text-white shadow-xs transition-colors duration-150 hover:bg-brand-red focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>See Details</span>
                <ArrowRight
                  strokeWidth={2.2}
                  className="h-3.5 w-3.5 shrink-0"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </article>

          {/* Card 2: Experienced Local Drivers */}
          <article className="group relative flex h-full min-h-[224px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-border-subtle bg-gradient-to-b from-mist via-white to-[#E9EFFB] p-6 text-center transition-[transform,border-color] duration-200 [@media(hover:hover)]:hover:-translate-y-0.5 [@media(hover:hover)]:hover:border-navy-800/35">
            <Compass
              strokeWidth={1.1}
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-6 -right-6 h-32 w-32 text-navy-800/[0.08]"
            />

            <p className="relative z-10 font-heading text-xs font-bold tracking-wide text-navy-950">
              Coastal &amp; Western Ghats Specialists
            </p>
            <h2 className="relative z-10 mt-1.5 text-balance font-heading text-[24px] font-bold leading-[1.14] text-red-cta sm:text-[26px]">
              Experienced Local Drivers
            </h2>
            <p className="relative z-10 mt-1.5 max-w-[30ch] text-xs leading-relaxed text-ink-muted sm:text-[13px]">
              Smooth Sampaje, Charmadi &amp; Shiradi ghat drives with fare told
              before pickup.
            </p>

            <div className="relative z-10 mt-5">
              <Link
                href="/outstation-taxi-mangalore"
                className="inline-flex min-h-[42px] items-center gap-1.5 whitespace-nowrap rounded-full bg-navy-950 px-5 text-xs font-semibold text-white transition-colors duration-150 hover:bg-navy-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-cta"
              >
                <span>Explore Outstation</span>
                <ArrowRight
                  strokeWidth={2.2}
                  className="h-3.5 w-3.5 shrink-0"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </article>

          {/* Card 3: 4 to 49 Seat Fleet */}
          <article className="group relative flex h-full min-h-[224px] items-center justify-between gap-4 overflow-hidden rounded-2xl bg-navy-800 bg-gradient-to-br from-navy-950 via-navy-800 to-[#03369E] p-5 text-white shadow-[var(--shadow-card)] transition-[transform,box-shadow] duration-200 [@media(hover:hover)]:hover:-translate-y-0.5 [@media(hover:hover)]:hover:shadow-[var(--shadow-card-hover)] sm:p-6 md:col-span-2 lg:col-span-1">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full border-[18px] border-white/[0.06]"
            />

            <div className="relative z-10 flex min-w-0 flex-1 flex-col items-start">
              <span className="font-heading text-[28px] font-bold leading-none tabular-nums text-white sm:text-[32px]">
                4 to 49
              </span>
              <h2 className="mt-1 font-heading text-base font-bold uppercase tracking-wide text-white/95">
                Seat Fleet
              </h2>
              <p className="mt-1.5 max-w-[26ch] text-xs leading-relaxed text-white/84 sm:text-[13px]">
                Sedan, Ertiga, Innova Crysta, 12-Seat TT &amp; Buses.
              </p>

              <Link
                href="/fleet"
                className="mt-4 inline-flex min-h-[42px] items-center gap-1.5 whitespace-nowrap rounded-full bg-red-cta pl-4 pr-3.5 text-xs font-semibold text-white shadow-xs transition-colors duration-150 hover:bg-brand-red focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>See Details</span>
                <ArrowRight
                  strokeWidth={2.2}
                  className="h-3.5 w-3.5 shrink-0"
                  aria-hidden="true"
                />
              </Link>
            </div>

            <div className="relative z-10 h-[160px] w-[124px] shrink-0 overflow-hidden rounded-xl border border-white/20 bg-navy-950/50 shadow-[0_10px_24px_oklch(0_0_0/0.3)] sm:h-[172px] sm:w-[152px] lg:w-[40%] lg:max-w-[168px]">
              <Image
                src="/images/destinations/kudroli-gokarnanatheshwara-temple-real.jpg"
                alt="Family and group cab tours across Mangalore temples and coastal Karnataka"
                fill
                decoding="async"
                sizes="(max-width: 640px) 140px, 180px"
                className="object-cover transition-transform duration-300 [@media(hover:hover)]:group-hover:scale-105"
              />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
