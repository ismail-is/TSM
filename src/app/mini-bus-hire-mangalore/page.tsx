import type { Metadata } from "next";
import { SERVICE_PAGES } from "@/data/service-pages";
import { ServiceRoutePageView } from "@/components/ServiceRoutePageView";

export const metadata: Metadata = {
  title: "Mini Bus Hire Mangalore | 22, 25, 33 & 49-Seater Buses",
  description:
    "Book a 22-seat Mini Bus or 25, 33 and 49-seat buses in Mangalore for weddings, college tours, corporate outings and pilgrimages. Call or WhatsApp +91 8861505754.",
  alternates: {
    canonical: "/mini-bus-hire-mangalore",
  },
};

export default function MiniBusHirePage() {
  return <ServiceRoutePageView content={SERVICE_PAGES.miniBus} />;
}
