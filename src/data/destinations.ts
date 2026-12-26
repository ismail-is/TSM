export type DestinationCategory = "all" | "temples" | "coast-hills";

export interface DestinationPlace {
  id: string;
  name: string;
  category: Exclude<DestinationCategory, "all">;
  categoryLabel: string;
  distanceLabel: string;
  summary: string;
  imageSrc: string;
  imageAlt: string;
  photoCredit: string;
  photoLicense: string;
  photoSourceUrl: string;
  routeHref?: string;
  whatsappMessage: string;
}

export const DESTINATION_FILTERS: {
  value: DestinationCategory;
  label: string;
}[] = [
  { value: "all", label: "All places" },
  { value: "temples", label: "Temples" },
  { value: "coast-hills", label: "Coast & hills" },
];

export const MANGALORE_DESTINATIONS: DestinationPlace[] = [
  {
    id: "kudroli-temple",
    name: "Kudroli Gokarnanatheshwara Temple",
    category: "temples",
    categoryLabel: "City temple",
    distanceLabel: "Mangalore City",
    summary:
      "Known for its golden Dravidian gopuram and Mangalore Dasara. Easy local cab pickup from Hampankatta, hotels or IXE Airport.",
    imageSrc: "/images/destinations/kudroli-gokarnanatheshwara-temple-real.jpg",
    imageAlt:
      "Kudroli Gokarnanatheshwara Temple courtyard and illuminated golden gopuram in Mangalore",
    photoCredit: "Laxminarasimh",
    photoLicense: "CC BY-SA 4.0",
    photoSourceUrl:
      "https://commons.wikimedia.org/wiki/File:Gokarnanatheshwara_Temple_in_Kudroli.jpg",
    whatsappMessage:
      "Hi TSM Travels, I need a local cab in Mangalore to visit Kudroli Gokarnanatheshwara Temple. Please share the fare.",
  },
  {
    id: "kadri-mangaladevi",
    name: "Kadri Manjunath & Mangaladevi Temples",
    category: "temples",
    categoryLabel: "City temples",
    distanceLabel: "Mangalore City",
    summary:
      "Mangalore's oldest historic shrines with traditional clay-tiled roofs and natural spring ponds. Ideal for half-day city darshan.",
    imageSrc: "/images/destinations/kadri-manjunatha-temple-real.jpg",
    imageAlt:
      "Kadri Manjunatha Temple clay-tiled roofs, white shikhara and stone courtyard in Mangalore",
    photoCredit: "Yakshitha",
    photoLicense: "CC BY-SA 4.0",
    photoSourceUrl:
      "https://commons.wikimedia.org/wiki/File:Kadri_Manjunatha_Temple.jpg",
    whatsappMessage:
      "Hi TSM Travels, I want to book a city temple cab in Mangalore for Kadri Manjunath and Mangaladevi temples.",
  },
  {
    id: "udupi-malpe",
    name: "Udupi Sri Krishna Matha & Malpe",
    category: "temples",
    categoryLabel: "Temple & coast",
    distanceLabel: "Approx. 60 km",
    summary:
      "Direct coastal highway ride via Surathkal to Sri Krishna Matha, Malpe Beach and Manipal — one-way or same-day return.",
    imageSrc: "/images/destinations/udupi-sri-krishna-matha-real.jpg",
    imageAlt:
      "Main entrance gopuram of Udupi Sri Krishna Matha temple in coastal Karnataka",
    photoCredit: "Avinashisonline",
    photoLicense: "CC BY-SA 4.0",
    photoSourceUrl:
      "https://commons.wikimedia.org/wiki/File:Udupi_Sri_krishna_temple_01.jpg",
    routeHref: "/mangalore-to-udupi-taxi",
    whatsappMessage:
      "Hi TSM Travels, I need a cab from Mangalore to Udupi Sri Krishna Matha and Malpe (approx. 60 km). Please share the fare.",
  },
  {
    id: "dharmasthala-kukke",
    name: "Dharmasthala & Kukke Subramanya",
    category: "temples",
    categoryLabel: "Temple circuit",
    distanceLabel: "73–110 km",
    summary:
      "Popular 1-day or overnight family pilgrimage through the Dakshina Kannada foothills in Sedan, Innova Crysta or Tempo Traveller.",
    imageSrc: "/images/destinations/dharmasthala-manjunatha-temple-real.jpg",
    imageAlt:
      "Shri Manjunatha Swamy Temple entrance and tiled courtyard at Dharmasthala, Karnataka",
    photoCredit: "Naveenbm",
    photoLicense: "CC BY-SA 3.0",
    photoSourceUrl: "https://commons.wikimedia.org/wiki/File:Dharmasthala_1.jpg",
    routeHref: "/mangalore-to-dharmasthala-taxi",
    whatsappMessage:
      "Hi TSM Travels, please share the cab fare from Mangalore for Dharmasthala and Kukke Subramanya darshan.",
  },
  {
    id: "coorg-madikeri",
    name: "Coorg (Madikeri) & Abbey Falls",
    category: "coast-hills",
    categoryLabel: "Hill station",
    distanceLabel: "Approx. 135 km",
    summary:
      "Misty coffee estates, waterfalls and homestays up Sampaje Ghat — available for direct airport drops or 2–3 day family tours.",
    imageSrc: "/images/destinations/coorg-abbey-falls-real.jpg",
    imageAlt:
      "Abbey Falls cascading over dark rock cliff surrounded by greenery in Madikeri, Coorg",
    photoCredit: "Ashwinstein",
    photoLicense: "CC BY-SA 4.0",
    photoSourceUrl:
      "https://commons.wikimedia.org/wiki/File:Abbey_Falls_in_Madikeri_,_Coorg.jpg",
    routeHref: "/mangalore-to-coorg-taxi",
    whatsappMessage:
      "Hi TSM Travels, I need a cab from Mangalore to Coorg (approx. 135 km). Please share the fare.",
  },
  {
    id: "bekal-fort",
    name: "Bekal Fort & Coastal Beaches",
    category: "coast-hills",
    categoryLabel: "Fort & beach",
    distanceLabel: "Approx. 64 km",
    summary:
      "Scenic coastal drive south of Mangalore past Ullal to Bekal Fort's Arabian Sea ramparts and seaside resorts.",
    imageSrc: "/images/destinations/bekal-fort-kasaragod-real.jpg",
    imageAlt:
      "Laterite sea bastion of Bekal Fort overlooking the Arabian Sea and sandy beach in Kasaragod",
    photoCredit: "Shafeeq Rahman",
    photoLicense: "CC BY-SA 3.0",
    photoSourceUrl:
      "https://commons.wikimedia.org/wiki/File:Bekal_Fort,_Kerala.jpg",
    routeHref: "/outstation-taxi-mangalore",
    whatsappMessage:
      "Hi TSM Travels, I need a cab from Mangalore to Bekal Fort (approx. 64 km). Please share the fare.",
  },
];
