export type VideoGlimpseCategory = "all" | "culture" | "heritage" | "coast-city";

export interface VideoGlimpse {
  id: string;
  src: string;
  poster: string;
  title: string;
  location: string;
  category: Exclude<VideoGlimpseCategory, "all">;
  categoryLabel: string;
  description: string;
  whatsappMessage: string;
}

export const VIDEO_GLIMPSE_CATEGORIES: {
  value: VideoGlimpseCategory;
  label: string;
}[] = [
  { value: "all", label: "All glimpses" },
  { value: "culture", label: "Culture" },
  { value: "heritage", label: "Heritage & temples" },
  { value: "coast-city", label: "Coast & landmarks" },
];

export const MANGALORE_VIDEO_GLIMPSES: VideoGlimpse[] = [
  {
    id: "pili-vesha-dasara",
    src: "/images/videos/3.mp4",
    poster: "/images/videos/posters/3.webp",
    title: "Pili Vesha & Mangalore Dasara",
    location: "Mangalore City",
    category: "culture",
    categoryLabel: "Culture",
    description:
      "Tulunadu's iconic tiger dance, drums and street festivities come alive across Mangalore during Navaratri and local temple celebrations.",
    whatsappMessage:
      "Hi TSM Travels, I would like to book a local cab in Mangalore for city sightseeing and festival visits. Please share the fare.",
  },
  {
    id: "karkala-bahubali",
    src: "/images/videos/2.mp4",
    poster: "/images/videos/posters/2.webp",
    title: "Karkala Bahubali Hill",
    location: "Karkala, Coastal Karnataka",
    category: "heritage",
    categoryLabel: "Heritage & temples",
    description:
      "Climb the monolithic granite steps to the historic Gomateshwara statue overlooking green Dakshina Kannada valleys on a peaceful half-day cab trip.",
    whatsappMessage:
      "Hi TSM Travels, I want to visit Karkala Bahubali and nearby temples from Mangalore. Please share the cab fare.",
  },
  {
    id: "surathkal-coast",
    src: "/images/videos/4.mp4",
    poster: "/images/videos/posters/4.webp",
    title: "Surathkal Beach & Headland",
    location: "Surathkal, Mangalore",
    category: "coast-city",
    categoryLabel: "Coast & landmarks",
    description:
      "Clean golden sands, coastal cliffs and turquoise Arabian Sea breezes just north of the city along the scenic NH 66 coastal stretch.",
    whatsappMessage:
      "Hi TSM Travels, I need a cab in Mangalore to visit Surathkal Beach and nearby coastal spots. Please share the fare.",
  },
  {
    id: "mangalore-backwaters",
    src: "/images/videos/9.mp4",
    poster: "/images/videos/posters/9.webp",
    title: "Coastal Backwaters & Boats",
    location: "Mangalore Coast",
    category: "culture",
    categoryLabel: "Culture",
    description:
      "Quiet palm-lined creeks, morning fishermen casting nets and calm coastal waterways tucked just minutes from city roads.",
    whatsappMessage:
      "Hi TSM Travels, I would like to plan a coastal sightseeing cab ride around Mangalore. Please share the fare.",
  },
  {
    id: "fishing-harbour",
    src: "/images/videos/5.mp4",
    poster: "/images/videos/posters/5.webp",
    title: "Mangalore Fishing Harbour",
    location: "Bunder Wharf, Mangalore",
    category: "coast-city",
    categoryLabel: "Coast & landmarks",
    description:
      "Rows of bright red and blue coastal trawlers lining Mangalore's historic working harbour, capturing the rhythm of everyday port life.",
    whatsappMessage:
      "Hi TSM Travels, I need a local sightseeing cab in Mangalore covering Bunder, temples and beaches. Please share the fare.",
  },
  {
    id: "hampankatta-clock-tower",
    src: "/images/videos/8.mp4",
    poster: "/images/videos/posters/8.webp",
    title: "Hampankatta Clock Tower",
    location: "Hampankatta, Mangalore",
    category: "coast-city",
    categoryLabel: "Coast & landmarks",
    description:
      "Mangalore's classic red-brick Clock Tower roundabout right at the heart of Hampankatta, steps away from our 24/7 local travel desk.",
    whatsappMessage:
      "Hi TSM Travels, I need a cab pickup near Hampankatta, Mangalore. Please share the fare.",
  },
  {
    id: "mangalore-twilight",
    src: "/images/videos/7.mp4",
    poster: "/images/videos/posters/7.webp",
    title: "Twilight Over Mangalore",
    location: "Central Mangalore",
    category: "coast-city",
    categoryLabel: "Coast & landmarks",
    description:
      "Evening blue hour settling across Mangalore's palm-filled hills, red tiled roofs and the Arabian Sea horizon.",
    whatsappMessage:
      "Hi TSM Travels, I would like to book an evening or airport transfer cab in Mangalore. Please share the fare.",
  },
  {
    id: "town-hall-skyline",
    src: "/images/videos/1.mp4",
    poster: "/images/videos/posters/1.webp",
    title: "Town Hall & City Centre",
    location: "Hampankatta, Mangalore",
    category: "heritage",
    categoryLabel: "Heritage & temples",
    description:
      "Lush parklands, heritage civic landmarks and bustling central roads connecting Mangalore railway station, hotels and temples.",
    whatsappMessage:
      "Hi TSM Travels, I need a local cab in Mangalore City for half-day or full-day travel. Please share the fare.",
  },
  {
    id: "explore-mangalore-city",
    src: "/images/videos/6.mp4",
    poster: "/images/videos/posters/6.webp",
    title: "Mangalore Landmarks & Skyline",
    location: "Kadri & City Circle",
    category: "coast-city",
    categoryLabel: "Coast & landmarks",
    description:
      "From the War Memorial circle near Kadri Park to Mangalore's growing coastal skyline, explore every corner comfortably with a local driver.",
    whatsappMessage:
      "Hi TSM Travels, I want to book a sightseeing cab across Mangalore landmarks. Please share the fare.",
  },
];
