"use client";

import { useState } from "react";
import { ExternalLink, MapPin } from "lucide-react";
import { BUSINESS } from "@/data/business";

export function MapEmbed() {
  const [mapLoaded, setMapLoaded] = useState(false);

  return (
    <div className="overflow-hidden rounded-2xl border border-transparent bg-mist shadow-[var(--shadow-card)]">
      {mapLoaded ? (
        <div className="relative aspect-[16/10] w-full bg-mist">
          <iframe
            title="TSM Travels Hampankatta Mangalore Location Map"
            src={BUSINESS.googleMapsEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-full w-full border-0"
            allowFullScreen
          />
        </div>
      ) : (
        <div className="flex aspect-[16/10] flex-col items-center justify-center p-6 text-center">
          <span
            className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-950 text-white shadow-xs"
            aria-hidden="true"
          >
            <MapPin className="h-6 w-6 text-brand-red" />
          </span>
          <p className="font-heading text-base font-semibold text-ink">
            TSM Travels, Hampankatta
          </p>
          <p className="mt-1 max-w-[360px] text-sm text-ink-muted">
            {BUSINESS.addressLine}
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setMapLoaded(true)}
              className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full bg-navy-950 px-5 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
            >
              Load Google Map
            </button>
            <a
              href={BUSINESS.googleMapsOpenUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-border-subtle bg-white px-4 text-sm font-semibold text-ink transition-colors hover:border-navy-800 hover:bg-mist"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
          <p className="mt-3 text-xs text-ink-muted">
            Map loads only when clicked to keep the page fast on mobile data.
          </p>
        </div>
      )}
    </div>
  );
}
