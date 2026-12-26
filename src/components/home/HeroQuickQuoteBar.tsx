"use client";

import { useState } from "react";
import { m, useReducedMotion } from "motion/react";
import { ArrowRight, CarFront, MapPin } from "lucide-react";
import { buildWhatsAppUrl } from "@/data/business";
import { trackEvent } from "@/lib/analytics";

const HERO_DESTINATIONS = [
  "Mangalore Airport (IXE)",
  "Udupi & Manipal (~60 km)",
  "Bekal Fort (~64 km)",
  "Dharmasthala (~73 km)",
  "Kukke Subramanya (~110 km)",
  "Coorg / Madikeri (~135 km)",
  "Mysore (~253 km)",
  "Bangalore (~344 km)",
  "Goa (~366 km)",
];

const HERO_CAB_TIERS = [
  "Sedan (4 seats)",
  "Ertiga (6 seats)",
  "Innova Crysta (6/7 seats)",
  "Tempo Traveller (12 seats)",
  "Mini Bus / Bus (22–49 seats)",
];

export function HeroQuickQuoteBar() {
  const prefersReduced = useReducedMotion();
  const [destination, setDestination] = useState("");
  const [vehicle, setVehicle] = useState(HERO_CAB_TIERS[0]);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  function handleQuickQuote(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const cleanDest = destination.trim() || "Mangalore local / airport";
    const msg = `Hi TSM Travels, please share the cab fare for ${cleanDest} (${vehicle}).`;
    const url = buildWhatsAppUrl(msg);

    trackEvent("whatsapp_click", {
      location: "hero_quick_quote_bar",
      label: cleanDest,
      vehicle,
    });

    setSubmittedUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <form
      onSubmit={handleQuickQuote}
      aria-label="Quick Mangalore cab fare enquiry"
      className="mt-6 w-full max-w-[560px] rounded-2xl border border-white/15 bg-white p-2 text-ink shadow-[var(--shadow-dock)] sm:rounded-full sm:p-1.5"
    >
      <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-0">
        {/* Destination field */}
        <div className="relative flex min-w-0 flex-1 items-center px-3 py-1 sm:border-r sm:border-border-subtle sm:pl-4 sm:pr-3">
          <MapPin
            strokeWidth={2}
            className="mr-2.5 h-4 w-4 shrink-0 text-brand-red"
            aria-hidden="true"
          />
          <div className="min-w-0 flex-1">
            <label
              htmlFor="hero-quick-dest"
              className="block text-[11px] font-semibold text-ink-muted"
            >
              Where to?
            </label>
            <input
              id="hero-quick-dest"
              type="text"
              list="hero-mangalore-destinations"
              placeholder="IXE Airport, Udupi, Coorg..."
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="w-full min-w-0 bg-transparent text-base font-semibold text-ink placeholder:font-normal placeholder:text-ink-muted/75 focus:outline-none sm:text-sm"
            />
            <datalist id="hero-mangalore-destinations">
              {HERO_DESTINATIONS.map((place) => (
                <option key={place} value={place} />
              ))}
            </datalist>
          </div>
        </div>

        {/* Cab size select */}
        <div className="relative flex min-w-0 items-center border-t border-border-subtle px-3 pb-1 pt-2 sm:w-[185px] sm:shrink-0 sm:border-t-0 sm:px-3 sm:py-1">
          <CarFront
            strokeWidth={2}
            className="mr-2 h-4 w-4 shrink-0 text-navy-800"
            aria-hidden="true"
          />
          <div className="min-w-0 flex-1">
            <label
              htmlFor="hero-quick-cab"
              className="block text-[11px] font-semibold text-ink-muted"
            >
              Cab size
            </label>
            <select
              id="hero-quick-cab"
              value={vehicle}
              onChange={(e) => setVehicle(e.target.value)}
              className="w-full cursor-pointer bg-transparent text-base font-semibold text-ink focus:outline-none sm:text-sm"
            >
              {HERO_CAB_TIERS.map((tier) => (
                <option key={tier} value={tier}>
                  {tier}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Circular red-cta submit pill */}
        <m.button
          type="submit"
          aria-label="Ask fare on WhatsApp"
          title="Ask fare on WhatsApp"
          whileTap={prefersReduced ? undefined : { scale: 0.96 }}
          transition={{ duration: 0.15 }}
          className="inline-flex min-h-[46px] w-full shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-red-cta px-4 text-sm font-semibold text-white transition-colors hover:bg-brand-red sm:h-12 sm:w-12 sm:rounded-full sm:px-0"
        >
          <span className="sm:hidden">Ask Fare on WhatsApp</span>
          <ArrowRight strokeWidth={2.25} className="h-5 w-5" aria-hidden="true" />
        </m.button>
      </div>
      {submittedUrl ? (
        <p role="status" className="px-3 pb-1.5 pt-2 text-center text-xs text-ink-muted sm:text-left">
          WhatsApp ready —{" "}
          <a
            href={submittedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-whatsapp underline underline-offset-2"
          >
            tap here to open WhatsApp
          </a>
        </p>
      ) : null}
    </form>
  );
}
