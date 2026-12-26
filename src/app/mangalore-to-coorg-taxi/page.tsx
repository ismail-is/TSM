import type { Metadata } from "next";
import { ROUTE_PAGES } from "@/data/route-pages";
import { ServiceRoutePageView } from "@/components/ServiceRoutePageView";

export const metadata: Metadata = {
  title: "Mangalore to Coorg Taxi | Madikeri Cab & Tour Fare",
  description:
    "Book a Mangalore to Coorg (Madikeri) taxi (~135 km) for one-way resort drops, IXE airport pickups or 2–3 day sightseeing tours. Sedan, Innova & Tempo Traveller. +91 8861505754.",
  alternates: {
    canonical: "/mangalore-to-coorg-taxi",
  },
};

export default function MangaloreToCoorgPage() {
  return <ServiceRoutePageView content={ROUTE_PAGES.coorg} />;
}
