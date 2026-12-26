export interface HeroJourneyStop {
  id: "airport-ixe" | "udupi" | "dharmasthala" | "kukke-subramanya" | "coorg";
  label: string;
  shortLabel: string;
  dropValue: string;
  regionNote: string;
  /**
   * Real owned or CC-licensed image path under /public, or null to render an
   * explicit placeholder backdrop until the owner drops in a verified photo.
   */
  imageSrc: string | null;
  expectedPhotoPath: string;
  imageAlt: string;
  imagePosition?: string;
  /** Coordinates within the 560x360 desktop SVG map viewBox */
  x: number;
  y: number;
  /** Cubic Bezier road path starting from Mangalore origin (128, 224) */
  roadPath: string;
  /** Label placement relative to the stop marker on the desktop SVG map */
  labelAlign: "top" | "right" | "bottom" | "left";
}

export const MAP_VIEWBOX = {
  width: 560,
  height: 360,
} as const;

export const MANGALORE_ORIGIN = {
  label: "Mangalore",
  sublabel: "Start",
  x: 128,
  y: 224,
} as const;

/**
 * Stops radiate from Mangalore (west coast) toward Bajpe Airport, Udupi north
 * along NH 66, Dharmasthala east, Kukke Subramanya southeast, and Coorg up the ghats.
 * Zero invented prices, distances, ratings or reviews.
 */
export const HERO_JOURNEY_STOPS: HeroJourneyStop[] = [
  {
    id: "airport-ixe",
    label: "Airport (IXE)",
    shortLabel: "Airport (IXE)",
    dropValue: "Mangalore Airport (IXE)",
    regionNote: "Bajpe terminal pickups and drops",
    imageSrc: "/images/cars/7.jpeg",
    expectedPhotoPath: "/public/images/cars/7.jpeg",
    imageAlt:
      "TSM Travels KA-19 taxi fleet parked along the Mangalore coast at sunset, ready for Airport (IXE) pickups",
    imagePosition: "object-[center_62%]",
    x: 238,
    y: 152,
    roadPath: "M 128 224 C 154 198, 196 168, 238 152",
    labelAlign: "top",
  },
  {
    id: "udupi",
    label: "Udupi",
    shortLabel: "Udupi",
    dropValue: "Udupi",
    regionNote: "Coastal drive along NH 66",
    imageSrc: "/images/destinations/udupi-sri-krishna-matha-real.jpg",
    expectedPhotoPath:
      "/public/images/destinations/udupi-sri-krishna-matha-real.jpg",
    imageAlt:
      "Illuminated entrance gopuram of Sri Krishna Matha temple in Udupi",
    imagePosition: "object-center",
    x: 190,
    y: 66,
    roadPath: "M 128 224 C 122 162, 148 112, 190 66",
    labelAlign: "right",
  },
  {
    id: "dharmasthala",
    label: "Dharmasthala",
    shortLabel: "Dharmasthala",
    dropValue: "Dharmasthala",
    regionNote: "Foothills temple route",
    imageSrc: "/images/destinations/dharmasthala-manjunatha-temple-real.jpg",
    expectedPhotoPath:
      "/public/images/destinations/dharmasthala-manjunatha-temple-real.jpg",
    imageAlt:
      "Shri Manjunatha Swamy Temple entrance with traditional tiled roof in Dharmasthala",
    imagePosition: "object-center",
    x: 382,
    y: 136,
    roadPath: "M 128 224 C 212 214, 294 170, 382 136",
    labelAlign: "top",
  },
  {
    id: "kukke-subramanya",
    label: "Kukke Subramanya",
    shortLabel: "Kukke Subramanya",
    dropValue: "Kukke Subramanya",
    regionNote: "Western Ghats temple valley",
    // TODO(owner): Add a verified photo at /public/images/destinations/kukke-subramanya.jpg and set imageSrc.
    imageSrc: null,
    expectedPhotoPath: "/public/images/destinations/kukke-subramanya.jpg",
    imageAlt: "Placeholder backdrop for Kukke Subramanya route from Mangalore",
    imagePosition: "object-center",
    x: 422,
    y: 232,
    roadPath: "M 128 224 C 228 238, 326 248, 422 232",
    labelAlign: "top",
  },
  {
    id: "coorg",
    label: "Coorg",
    shortLabel: "Coorg",
    dropValue: "Coorg",
    regionNote: "Sampaje Ghat hill country",
    imageSrc: "/images/destinations/coorg-raja-seat-hills-real.jpg",
    expectedPhotoPath:
      "/public/images/destinations/coorg-raja-seat-hills-real.jpg",
    imageAlt:
      "Panoramic view across green Western Ghats hills and valleys in Coorg",
    imagePosition: "object-[center_45%]",
    x: 444,
    y: 304,
    roadPath: "M 128 224 C 226 266, 336 296, 444 304",
    labelAlign: "left",
  },
];

export const HERO_VEHICLES = [
  "Innova",
  "Innova Crysta",
  "Tempo Traveller (12 seats)",
  "Mini Bus",
  "Bus",
  "Wedding Car",
] as const;

export type HeroVehicleOption = (typeof HERO_VEHICLES)[number];
