import type { Metadata } from "next";
import { SERVICE_PAGES } from "@/data/service-pages";
import { ServiceRoutePageView } from "@/components/ServiceRoutePageView";

export const metadata: Metadata = {
  title: "Mangalore Airport Taxi (IXE) | 24/7 Pickup & Drop",
  description:
    "Book a 24/7 Mangalore Airport (IXE) taxi for Bajpe pickups and drops to Hampankatta, Surathkal, Ullal, Manipal, Udupi and Coorg. Call or WhatsApp +91 8861505754.",
  alternates: {
    canonical: "/airport-taxi-mangalore",
  },
};

export default function AirportTaxiPage() {
  return <ServiceRoutePageView content={SERVICE_PAGES.airport} />;
}
