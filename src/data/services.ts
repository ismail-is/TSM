export interface ServiceItem {
  id: string;
  name: string;
  summary: string;
  href: string;
  linkLabel: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "local-cab",
    name: "Local Cab Service",
    summary:
      "Point-to-point and hourly cabs across Hampankatta, Surathkal, Ullal and Mangalore city.",
    href: "/fleet",
    linkLabel: "See cabs",
  },
  {
    id: "airport-taxi",
    name: "Mangalore Airport (IXE) Pickup & Drop",
    summary:
      "24/7 pickups and drops at Bajpe airport matched to your flight arrival or departure.",
    href: "/airport-taxi-mangalore",
    linkLabel: "Airport taxi",
  },
  {
    id: "outstation-taxi",
    name: "Outstation Taxi",
    summary:
      "One-way and round-trip highway cabs from Mangalore across Karnataka, Kerala and Goa.",
    href: "/outstation-taxi-mangalore",
    linkLabel: "Outstation trips",
  },
  {
    id: "innova-cabs",
    name: "Innova / Innova Crysta Cabs",
    summary:
      "6 and 7-seater SUVs with AC and luggage room for family trips and corporate travel.",
    href: "/innova-cab-mangalore",
    linkLabel: "Innova cabs",
  },
  {
    id: "sedan-ertiga",
    name: "Sedan & Ertiga Cabs",
    summary:
      "4-seater Sedans and 6-seater Ertiga cabs for daily city rides, airport runs and short trips.",
    href: "/fleet",
    linkLabel: "View cars",
  },
  {
    id: "tempo-traveller",
    name: "Tempo Traveller (12 Seats)",
    summary:
      "Group travel for family pilgrimages, Coorg weekend plans and office outings.",
    href: "/tempo-traveller-mangalore",
    linkLabel: "Tempo Traveller",
  },
  {
    id: "mini-bus-bus",
    name: "Mini Bus & Bus Hire",
    summary:
      "22-seat mini buses plus 25, 33 and 49-seat buses for weddings, colleges and large groups.",
    href: "/mini-bus-hire-mangalore",
    linkLabel: "Bus hire",
  },
  {
    id: "wedding-cars",
    name: "Wedding Cars",
    summary:
      "Clean, chauffeur-driven cars for wedding families along with guest pickup vehicles.",
    href: "/wedding-car-rental-mangalore",
    linkLabel: "Wedding cars",
  },
  {
    id: "tour-taxi",
    name: "Tour Taxi for Bekal, Coorg & Temple Circuits",
    summary:
      "Custom single-day and multi-day tours to Bekal, Coorg, Udupi, Dharmasthala, Kukke and Kollur.",
    href: "/mangalore-to-coorg-taxi",
    linkLabel: "Tour routes",
  },
];
