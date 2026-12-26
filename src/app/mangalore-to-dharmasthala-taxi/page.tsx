import type { Metadata } from "next";
import { ROUTE_PAGES } from "@/data/route-pages";
import { ServiceRoutePageView } from "@/components/ServiceRoutePageView";

export const metadata: Metadata = {
  title: "Mangalore to Dharmasthala Taxi | Same-Day Temple Cab",
  description:
    "Book a Mangalore to Dharmasthala taxi (~73 km) for early-morning darshan, same-day returns or combined Kukke Subramanya temple trips. Sedan, Ertiga, Innova & TT. +91 8861505754.",
  alternates: {
    canonical: "/mangalore-to-dharmasthala-taxi",
  },
};

export default function MangaloreToDharmasthalaPage() {
  return <ServiceRoutePageView content={ROUTE_PAGES.dharmasthala} />;
}
