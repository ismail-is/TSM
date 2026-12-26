import type { Metadata } from "next";
import { SERVICE_PAGES } from "@/data/service-pages";
import { ServiceRoutePageView } from "@/components/ServiceRoutePageView";

export const metadata: Metadata = {
  title: "Innova Cab Mangalore | 6 & 7-Seater Innova Crysta Hire",
  description:
    "Book an Innova or Innova Crysta cab in Mangalore with driver for IXE airport transfers, family temple tours, Coorg trips and corporate travel. Call +91 8861505754.",
  alternates: {
    canonical: "/innova-cab-mangalore",
  },
};

export default function InnovaCabPage() {
  return <ServiceRoutePageView content={SERVICE_PAGES.innova} />;
}
