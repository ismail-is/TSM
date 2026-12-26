import type { Metadata } from "next";
import { ROUTE_PAGES } from "@/data/route-pages";
import { ServiceRoutePageView } from "@/components/ServiceRoutePageView";

export const metadata: Metadata = {
  title: "Mangalore to Udupi Taxi | Manipal & Sri Krishna Matha Cab",
  description:
    "Hire a Mangalore to Udupi & Manipal taxi (~60 km via Surathkal) for IXE airport transfers, Sri Krishna Matha darshan, Malpe Beach and KMC visits. Call +91 8861505754.",
  alternates: {
    canonical: "/mangalore-to-udupi-taxi",
  },
};

export default function MangaloreToUdupiPage() {
  return <ServiceRoutePageView content={ROUTE_PAGES.udupi} />;
}
