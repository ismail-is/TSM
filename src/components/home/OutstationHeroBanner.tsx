import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeadingReveal } from "@/components/motion/StaggerReveal";

/**
 * Tourex full-bleed scenic coastal divider banner with subtle giant outlined background display word.
 */
export function OutstationHeroBanner() {
  return (
    <section
      aria-labelledby="outstation-banner-heading"
      className="relative overflow-hidden bg-navy-950 py-20 text-center text-white sm:py-24 lg:py-28"
    >
      <Image
        src="/images/destinations/malpe-beach-sunset-real.jpg"
        alt="Golden sunset reflection along Malpe Beach on the coastal Karnataka highway"
        fill
        sizes="100vw"
        className="object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-navy-950/75 via-navy-950/65 to-navy-950/88"
      />

      <div className="relative z-10 mx-auto max-w-[820px] px-4 sm:px-6 lg:px-8">
        <HeadingReveal>
          <p className="font-heading text-xs font-semibold tracking-wide text-white/90 sm:text-sm">
            Karnataka • Kerala • Goa
          </p>
          <h2
            id="outstation-banner-heading"
            className="mt-2 font-heading text-[28px] font-bold leading-[1.15] text-white sm:text-[40px] lg:text-[46px]"
          >
            Outstation Cabs &amp; Group Tours Across Coastal Karnataka
          </h2>
          <p className="mx-auto mt-3 max-w-[54ch] text-base text-white/88">
            One-way drops, same-day temple circuits and multi-day family tours
            from Mangalore with experienced highway drivers.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="#book"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-white pl-6 pr-5 text-sm font-semibold text-navy-950 shadow-[var(--shadow-pill)] transition-colors hover:bg-mist sm:text-base"
            >
              <span>Book Your Trip Now</span>
              <ArrowRight strokeWidth={2} className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/outstation-taxi-mangalore"
              className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-white/35 bg-navy-950/40 px-6 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:bg-navy-950/70 sm:text-base"
            >
              View All Routes
            </Link>
          </div>
        </HeadingReveal>
      </div>

      {/* Subtle oversized outlined display watermark at bottom edge (Tourex signature) */}
      <p
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -bottom-4 select-none text-center font-heading text-[56px] font-bold tracking-[0.1em] text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.22)] sm:text-[88px] lg:text-[116px]"
      >
        MANGALORE TOURS
      </p>
    </section>
  );
}
