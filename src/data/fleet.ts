export type GroupSizeFilter = "all" | "1-4" | "5-7" | "8-22" | "23+";

export interface FleetVehicle {
  id: string;
  name: string;
  seatsLabel: string;
  groupBucket: Exclude<GroupSizeFilter, "all">;
  bestUse: string;
  /**
   * TODO(owner): Drop real vehicle photos into /public/images/fleet/ and set imageSrc
   * (for example: "/images/fleet/innova-crysta-mangalore.jpg"). Leave null to show a clear placeholder.
   */
  imageSrc: string | null;
  expectedFilePath: string;
  imageAlt: string;
  detailHref?: string;
}

export const FLEET_FILTER_OPTIONS: { value: GroupSizeFilter; label: string }[] =
  [
    { value: "all", label: "All" },
    { value: "1-4", label: "1–4 seats" },
    { value: "5-7", label: "5–7 seats" },
    { value: "8-22", label: "8–22 seats" },
    { value: "23+", label: "23+ seats" },
  ];

export const FLEET: FleetVehicle[] = [
  {
    id: "sedan",
    name: "Sedan",
    seatsLabel: "4 seats",
    groupBucket: "1-4",
    bestUse:
      "Best for airport drops, solo or couple travel, office visits and local Mangalore errands.",
    imageSrc: "/images/cars/10.jpeg",
    expectedFilePath: "/public/images/cars/10.jpeg",
    imageAlt: "4-seater Sedan taxi for Mangalore local and airport trips",
    detailHref: "/fleet",
  },
  {
    id: "ertiga",
    name: "Ertiga",
    seatsLabel: "6 seats",
    groupBucket: "5-7",
    bestUse:
      "Best for small families with airport bags and day trips to Udupi, Manipal or Dharmasthala.",
    imageSrc: "/images/cars/16.jpeg",
    expectedFilePath: "/public/images/cars/16.jpeg",
    imageAlt: "6-seater Ertiga cab for family trips in Mangalore",
    detailHref: "/fleet",
  },
  {
    id: "innova-crysta",
    name: "Innova Crysta",
    seatsLabel: "6 / 7 seats",
    groupBucket: "5-7",
    bestUse:
      "Best for highway comfort on Coorg, Mysore, Bangalore, Goa and corporate outstation rides.",
    imageSrc: "/images/cars/15.jpeg",
    expectedFilePath: "/public/images/cars/15.jpeg",
    imageAlt: "Innova Crysta 6/7-seater cab for Mangalore outstation travel",
    detailHref: "/innova-cab-mangalore",
  },
  {
    id: "tempo-traveller",
    name: "Tempo Traveller",
    seatsLabel: "12 seats",
    groupBucket: "8-22",
    bestUse:
      "Best for family temple circuits, Coorg or Bekal group trips and airport pickups with luggage.",
    imageSrc: "/images/cars/26.jpeg",
    expectedFilePath: "/public/images/cars/26.jpeg",
    imageAlt: "12-seater Tempo Traveller for group tours from Mangalore",
    detailHref: "/tempo-traveller-mangalore",
  },
  {
    id: "mini-bus",
    name: "Mini Bus",
    seatsLabel: "22 seats",
    groupBucket: "8-22",
    bestUse:
      "Best for wedding guest shuttles, office outings and medium pilgrimage groups.",
    imageSrc: "/images/cars/mini-bus-mangalore.jpg",
    expectedFilePath: "/public/images/cars/mini-bus-mangalore.jpg",
    imageAlt: "22-seater Mini Bus available for hire in Mangalore",
    detailHref: "/mini-bus-hire-mangalore",
  },
  {
    id: "bus",
    name: "Bus",
    seatsLabel: "25, 33 & 49 seats",
    groupBucket: "23+",
    bestUse:
      "Best for large wedding parties, college tours, corporate events and multi-day group travel.",
    imageSrc: "/images/cars/coach-bus-mangalore.jpg",
    expectedFilePath: "/public/images/cars/coach-bus-mangalore.jpg",
    imageAlt: "25, 33 and 49-seater buses for group hire in Mangalore",
    detailHref: "/mini-bus-hire-mangalore",
  },
];

export const BOOKING_VEHICLE_OPTIONS = [
  "Sedan (4 seats)",
  "Ertiga (6 seats)",
  "Innova Crysta (6/7 seats)",
  "Tempo Traveller (12 seats)",
  "Mini Bus (22 seats)",
  "Bus (25 / 33 / 49 seats)",
  "Not sure — suggest best option",
] as const;
