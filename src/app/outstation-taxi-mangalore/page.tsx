import type { Metadata } from "next";
import { SERVICE_PAGES } from "@/data/service-pages";
import { ServiceRoutePageView } from "@/components/ServiceRoutePageView";

export const metadata: Metadata = {
  title: "Outstation Taxi Mangalore | One-Way & Round-Trip Cabs",
  description:
    "Hire an outstation taxi from Mangalore to Udupi, Coorg, Dharmasthala, Kukke Subramanya, Mysore, Bangalore and Goa. Sedan, Innova, Tempo Traveller & bus hire. +91 8861505754.",
  alternates: {
    canonical: "/outstation-taxi-mangalore",
  },
};

export default function OutstationTaxiPage() {
  return <ServiceRoutePageView content={SERVICE_PAGES.outstation} />;
}
