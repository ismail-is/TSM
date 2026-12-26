import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/StaggerReveal";

/**
 * High-contrast 3-card visual highlight strip placed right at the top below the booking dock:
 * Card 1: Full-bleed genuine coastal photo + bold circular 24/7 Direct Drop badge + pill CTA
 * Card 2: Light airy mist center card + bold "Experienced Local Drivers" display + navy pill CTA
 * Card 3: Deep brand navy card + subtle concentric rings + "4 to 49 Seat Fleet" + red pill CTA
 */
export function TopHighlightsStrip() {
  return (
    <section
      aria-label="TSM Travels key service highlights"
      className="bg-white py-6 sm:py-8"
    >
      <div className="w-full px-5 sm:px-8 lg:px-14 xl:px-20 2xl:px-28">
        <StaggerContainer
          as="div"
          stagger={0.08}
          className="grid gap-5 md:grid-cols-3"
        >
          {/* Card 1: Direct Drop — Full-bleed genuine photo + bold circular top-right badge */}
          <StaggerItem
            y={12}
            className="group relative flex min-h-[218px] flex-col justify-between overflow-hidden rounded-2xl bg-navy-950 p-5 text-white shadow-[var(--shadow-card)] transition-[transform,box-shadow] duration-200 [@media(hover:hover)]:hover:-translate-y-0.5 [@media(hover:hover)]:hover:shadow-[var(--shadow-card-hover)]"
          >
            <Image
              src="/images/destinations/bekal-fort-kasaragod-real.jpg"
              alt="Direct coastal drop routes from Mangalore to Bekal, Udupi and Bajpe Airport"
              fill
              sizes="(max-width: 768px) 100vw, 390px"
              className="object-cover object-center transition-transform duration-300 [@media(hover:hover)]:group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-navy-950/90 via-navy-950/68 to-navy-950/45"
            />

            {/* Signature circular accent badge top-right */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-4 -top-5 flex h-28 w-28 flex-col items-center justify-center rounded-full bg-red-cta pt-3 pr-2 text-center text-white shadow-[0_8px_22px_oklch(0_0_0/0.3)]"
            >
              <span className="font-heading text-xl font-bold leading-none tabular-nums">
                24/7
              </span>
              <span className="mt-1 text-[11px] font-semibold leading-tight text-white/95">
                Direct Drop
              </span>
            </div>

            <div className="relative z-10 max-w-[65%]">
              <p className="text-xs font-semibold text-white/85">
                IXE Airport &amp; Outstation
              </p>
              <h2 className="mt-1 font-heading text-xl font-bold leading-snug text-white sm:text-[22px]">
                Direct Point-to-Point Drops
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-white/85">
                Bajpe Airport, Manipal, Udupi, Bekal &amp; Coorg one-way cabs.
              </p>
            </div>

            <div className="relative z-10 mt-5 flex justify-end">
              <Link
                href="/airport-taxi-mangalore"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-red-cta pl-4 pr-3.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-brand-red"
              >
                <span>See Details</span>
                <ArrowRight
                  strokeWidth={2.2}
                  className="h-3.5 w-3.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </StaggerItem>

          {/* Card 2: Light Airy Mist Center Card — Experienced Local Drivers */}
          <StaggerItem
            y={12}
            className="group relative flex min-h-[218px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-border-subtle bg-gradient-to-b from-mist via-white to-[#E9EFFB] p-6 text-center shadow-[var(--shadow-card)] transition-[transform,box-shadow] duration-200 [@media(hover:hover)]:hover:-translate-y-0.5 [@media(hover:hover)]:hover:shadow-[var(--shadow-card-hover)]"
          >
            {/* Subtle decorative coastal compass contour bottom-right */}
            <Compass
              strokeWidth={1.1}
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-6 -right-6 h-32 w-32 text-navy-800/[0.08]"
            />

            <p className="relative z-10 font-heading text-xs font-bold tracking-wide text-navy-950">
              Coastal &amp; Western Ghats Specialists
            </p>
            <h2 className="relative z-10 mt-1.5 font-heading text-[24px] font-bold leading-[1.14] text-red-cta sm:text-[26px]">
              Experienced Local Drivers
            </h2>
            <p className="relative z-10 mt-1.5 max-w-[28ch] text-xs leading-relaxed text-ink-muted">
              Smooth Sampaje, Charmadi &amp; Shiradi ghat drives with fare told
              before pickup.
            </p>

            <div className="relative z-10 mt-4">
              <Link
                href="/outstation-taxi-mangalore"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-navy-950 px-5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-navy-800"
              >
                <span>Explore Outstation</span>
                <ArrowRight
                  strokeWidth={2.2}
                  className="h-3.5 w-3.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </StaggerItem>

          {/* Card 3: Deep Brand Navy Card — Bold Left Typography + Right Framed Landmark Visual */}
          <StaggerItem
            y={12}
            className="group relative flex min-h-[218px] items-center justify-between gap-3 overflow-hidden rounded-2xl bg-navy-800 bg-gradient-to-br from-navy-950 via-navy-800 to-[#03369E] p-5 text-white shadow-[var(--shadow-card)] transition-[transform,box-shadow] duration-200 [@media(hover:hover)]:hover:-translate-y-0.5 [@media(hover:hover)]:hover:shadow-[var(--shadow-card-hover)]"
          >
            {/* Subtle concentric arc graphic echoing card 3 style in pure brand navy */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full border-[18px] border-white/[0.06]"
            />

            <div className="relative z-10 flex max-w-[58%] flex-col items-start">
              <span className="font-heading text-[28px] font-bold leading-none tabular-nums text-white sm:text-[32px]">
                4 to 49
              </span>
              <h2 className="mt-1 font-heading text-base font-bold uppercase tracking-wide text-white/95">
                Seat Fleet
              </h2>
              <p className="mt-1 text-xs leading-snug text-white/80">
                Sedan, Ertiga, Innova Crysta, 12-Seat TT &amp; Buses.
              </p>

              <Link
                href="/fleet"
                className="mt-4 inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-red-cta pl-4 pr-3.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-brand-red"
              >
                <span>See Details</span>
                <ArrowRight
                  strokeWidth={2.2}
                  className="h-3.5 w-3.5"
                  aria-hidden="true"
                />
              </Link>
            </div>

            {/* Right framed genuine Mangalore photo */}
            <div className="relative z-10 h-[168px] w-[42%] shrink-0 overflow-hidden rounded-xl border border-white/20 bg-navy-950/50 shadow-[0_10px_24px_oklch(0_0_0/0.3)]">
              <Image
                src="/images/destinations/kudroli-gokarnanatheshwara-temple-real.jpg"
                alt="Family and group cab tours across Mangalore temples and coastal Karnataka"
                fill
                sizes="180px"
                className="object-cover transition-transform duration-300 [@media(hover:hover)]:group-hover:scale-105"
              />
            </div>
          </StaggerItem>
        </StaggerContainer>
      </div>
    </section>
  );
}
