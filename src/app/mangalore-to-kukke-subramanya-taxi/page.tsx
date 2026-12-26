import type { Metadata } from "next";
import { ROUTE_PAGES } from "@/data/route-pages";
import { ServiceRoutePageView } from "@/components/ServiceRoutePageView";

export const metadata: Metadata = {
  title: "Mangalore to Kukke Subramanya Taxi | Temple Cab Hire",
  description:
    "Book a Mangalore to Kukke Subramanya taxi (~110 km) for same-day darshan, multi-day seva stays or combined Dharmasthala temple tours. Call or WhatsApp +91 8861505754.",
  alternates: {
    canonical: "/mangalore-to-kukke-subramanya-taxi",
  },
};

export default function MangaloreToKukkePage() {
  return <ServiceRoutePageView content={ROUTE_PAGES.kukke} />;
}
