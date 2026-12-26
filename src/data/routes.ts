export interface PopularRoute {
  id: string;
  destination: string;
  /**
   * Approximate road distance in km from Mangalore.
   * TODO(owner): Verify distances before final sign-off.
   */
  approxKm: number;
  note: string;
  routeHref?: string;
}

export const POPULAR_ROUTES: PopularRoute[] = [
  {
    id: "udupi",
    destination: "Udupi",
    approxKm: 60,
    note: "Sri Krishna Matha, Malpe & Manipal",
    routeHref: "/mangalore-to-udupi-taxi",
  },
  {
    id: "bekal",
    destination: "Bekal",
    approxKm: 64,
    note: "Bekal Fort & coastal resorts",
  },
  {
    id: "dharmasthala",
    destination: "Dharmasthala",
    approxKm: 73,
    note: "Sri Manjunatha Temple day & return trips",
    routeHref: "/mangalore-to-dharmasthala-taxi",
  },
  {
    id: "kukke-subramanya",
    destination: "Kukke Subramanya",
    approxKm: 110,
    note: "Temple darshan & Dharmasthala combo",
    routeHref: "/mangalore-to-kukke-subramanya-taxi",
  },
  {
    id: "kollur",
    destination: "Kollur",
    approxKm: 129,
    note: "Mookambika Temple via Kundapura",
  },
  {
    id: "coorg",
    destination: "Coorg",
    approxKm: 135,
    note: "Madikeri, homestays & sightseeing",
    routeHref: "/mangalore-to-coorg-taxi",
  },
  {
    id: "murudeshwar",
    destination: "Murudeshwar",
    approxKm: 159,
    note: "Coastal highway temple & beach trip",
  },
  {
    id: "mysore",
    destination: "Mysore",
    approxKm: 253,
    note: "Direct highway drop or round trip",
  },
  {
    id: "bangalore",
    destination: "Bangalore",
    approxKm: 344,
    note: "City & Kempegowda Airport transfers",
  },
  {
    id: "goa",
    destination: "Goa",
    approxKm: 366,
    note: "South & North Goa highway cab",
  },
  {
    id: "tirupati",
    destination: "Tirupati",
    approxKm: 602,
    note: "Multi-day family pilgrimage vehicle",
  },
];
