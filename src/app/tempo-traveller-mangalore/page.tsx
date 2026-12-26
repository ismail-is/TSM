import type { Metadata } from "next";
import { SERVICE_PAGES } from "@/data/service-pages";
import { ServiceRoutePageView } from "@/components/ServiceRoutePageView";

export const metadata: Metadata = {
  title: "Tempo Traveller Mangalore | 12-Seater Hire with Driver",
  description:
    "Hire a 12-seater Tempo Traveller in Mangalore for family temple circuits, Coorg and Bekal tours, airport group pickups and weddings. Call or WhatsApp +91 8861505754.",
  alternates: {
    canonical: "/tempo-traveller-mangalore",
  },
};

export default function TempoTravellerPage() {
  return <ServiceRoutePageView content={SERVICE_PAGES.tempoTraveller} />;
}
