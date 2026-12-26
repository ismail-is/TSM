import Link from "next/link";
import {
  ArrowRight,
  BusFront,
  CarFront,
  Headphones,
  MapPin,
  Users,
} from "lucide-react";
import { BUSINESS } from "@/data/business";
import {
  HeadingReveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/StaggerReveal";
import { RollingStatNumber } from "@/components/motion/RollingStatNumber";

const SECONDARY_STATS = [
  {
    value: "2K",
    label: "Happy clients",
    detail:
      "Families, solo flyers and corporate guests travelling across Mangalore and Manipal.",
    icon: Users,
    accent: "navy" as const,
  },
  {
    value: "3K+",
    label: "Destinations",
    detail:
      "Coastal temples, hill stations, beaches and highway routes covered across South India.",
    icon: MapPin,
    accent: "navy" as const,
  },
  {
    value: "24/7",
    label: "Support available",
    detail:
      "Direct call and WhatsApp dispatch for early IXE flights and late-night pickups.",
    icon: Headphones,
    accent: "red" as const,
  },
  {
    value: "4–49",
    label: "Seat fleet range",
    detail:
      "Sedans, Ertiga, Innova Crysta, 12-seat Tempo Travellers, mini buses and coaches.",
    icon: BusFront,
    accent: "navy" as const,
  },
];

/**
 * Asymmetric 5-card bento metrics section:
 * Left tall brand-navy anchor card (15+ Years in business) with circular icon badge,
 * paired with a 2x2 grid of crisp hairline-bordered white stat cards on the right.
 */
export function StatsBentoSection() {
  return (
    <section
      aria-labelledby="tsm-stats-heading"
      className="bg-white py-12 sm:py-16"
    >
      <div className="w-full px-5 sm:px-8 lg:px-14 xl:px-20 2xl:px-28">
        <HeadingReveal className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-[56ch]">
            <h2
              id="tsm-stats-heading"
              className="font-heading text-[26px] font-bold leading-[1.15] text-navy-950 sm:text-[34px]"
            >
              Experience across Mangalore and coastal Karnataka roads
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-base">
              Run directly from our Hampankatta office with local drivers, clean
              vehicles and upfront fares confirmed before pickup.
            </p>
          </div>
          <Link
            href="/about"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 self-start text-sm font-semibold text-navy-800 transition-colors hover:text-red-cta sm:self-end"
          >
            <span>More about TSM Travels</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </HeadingReveal>

        <StaggerContainer
          stagger={0.06}
          className="mt-8 grid gap-4 sm:gap-5 lg:grid-cols-12"
        >
          {/* Left Featured Tall Brand-Navy Card (IndiGo-style anchor card) */}
          <StaggerItem y={14} className="lg:col-span-5">
            <div className="tsm-bg-navy-sheen relative flex h-full min-h-[240px] flex-col justify-between overflow-hidden rounded-[22px] p-7 text-white shadow-[var(--shadow-elevated)] sm:min-h-[340px] sm:p-9">
              {/* Top red brand rule */}
              <div className="flex items-center justify-between gap-4">
                <span
                  className="inline-block h-1 w-10 rounded-full bg-brand-red"
                  aria-hidden="true"
                />
                <span className="text-xs font-medium text-white/75">
                  Hampankatta, Mangalore
                </span>
              </div>

              {/* Main oversized stat + floating circular white badge on right */}
              <div className="my-6 flex items-center justify-between gap-4">
                <div>
                  <p className="font-heading text-[52px] font-bold leading-none tracking-tight tabular-nums text-white sm:text-[64px]">
                    <RollingStatNumber
                      value="15+"
                      extraSpins={1}
                      baseDurationMs={950}
                      staggerMs={150}
                    />
                  </p>
                  <p className="mt-3 font-heading text-2xl font-semibold leading-tight text-white sm:text-[28px]">
                    Years in
                    <br />
                    business
                  </p>
                </div>

                {/* Circular white icon medallion mirroring the reference layout */}
                <div
                  aria-hidden="true"
                  className="flex h-15 w-15 shrink-0 items-center justify-center rounded-full bg-white text-navy-950 shadow-[0_10px_28px_rgba(1,11,47,0.35)] sm:h-16 sm:w-16"
                >
                  <CarFront strokeWidth={1.75} className="h-7 w-7 text-navy-800" />
                </div>
              </div>

              {/* Authentic desk context line */}
              <p className="max-w-[34ch] text-sm leading-relaxed text-white/80">
                Daily airport pickups at Bajpe (IXE), temple circuits and
                outstation road trips backed by{" "}
                <span className="font-semibold text-white">
                  {BUSINESS.phoneDisplay}
                </span>
                .
              </p>
            </div>
          </StaggerItem>

          {/* Right 2x2 Grid of Hairline-Bordered White Cards */}
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:col-span-7">
            {SECONDARY_STATS.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.label} y={14}>
                  <article className="group flex h-full flex-col justify-between rounded-[22px] border border-[#C8D8F0] bg-white p-4.5 shadow-[0_2px_10px_rgba(1,11,47,0.03)] transition-all duration-200 sm:p-7 [@media(hover:hover)]:hover:-translate-y-0.5 [@media(hover:hover)]:hover:border-navy-800/45 [@media(hover:hover)]:hover:shadow-[var(--shadow-elevated)]">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-heading text-[30px] font-bold leading-none tracking-tight tabular-nums text-navy-950 sm:text-[42px]">
                          {item.value === "2K" || item.value === "3K+" ? (
                            <RollingStatNumber
                              value={item.value}
                              extraSpins={1}
                              baseDurationMs={850}
                              staggerMs={120}
                            />
                          ) : (
                            item.value
                          )}
                        </p>
                        <h3 className="mt-2 font-heading text-[15px] font-semibold leading-snug text-navy-950 sm:mt-2.5 sm:text-xl">
                          {item.label}
                        </h3>
                      </div>

                      <span
                        aria-hidden="true"
                        className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full sm:h-10 sm:w-10 ${
                          item.accent === "red"
                            ? "bg-red-cta/10 text-red-cta"
                            : "bg-mist text-navy-800"
                        }`}
                      >
                        <Icon strokeWidth={1.75} className="h-4 w-4 sm:h-5 sm:w-5" />
                      </span>
                    </div>

                    <p className="mt-3 text-xs leading-relaxed text-ink-muted sm:mt-4 sm:text-sm">
                      {item.detail}
                    </p>
                  </article>
                </StaggerItem>
              );
            })}
          </div>
        </StaggerContainer>
      </div>
    </section>
  );
}
