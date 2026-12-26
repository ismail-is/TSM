import type { Metadata } from "next";
import { SERVICE_PAGES } from "@/data/service-pages";
import { ServiceRoutePageView } from "@/components/ServiceRoutePageView";

export const metadata: Metadata = {
  title: "Wedding Car Rental Mangalore | Cars & Guest Buses",
  description:
    "Book chauffeur-driven wedding cars, Innova Crysta cabs, 12-seat Tempo Travellers and guest buses in Mangalore from TSM Travels. Call or WhatsApp +91 8861505754.",
  alternates: {
    canonical: "/wedding-car-rental-mangalore",
  },
};

export default function WeddingCarRentalPage() {
  return <ServiceRoutePageView content={SERVICE_PAGES.wedding} />;
}
