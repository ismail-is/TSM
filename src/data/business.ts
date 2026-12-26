export const BUSINESS = {
  name: "TSM Travels",
  fullName: "TSM Travels (Taxi Services Mangalore)",
  domain: "https://taxiservicesmangalore.in",
  addressLine:
    "Ground Floor, GHS, Opposite Tara Clinic, Hampankatta, Mangalore 575001",
  address: {
    streetAddress: "Ground Floor, GHS, Opposite Tara Clinic, Hampankatta",
    addressLocality: "Mangalore",
    addressRegion: "Karnataka",
    postalCode: "575001",
    addressCountry: "IN",
  },
  phoneDisplay: "+91 8861505754",
  telHref: "tel:+918861505754",
  whatsappNumber: "918861505754",
  whatsappUrl: "https://wa.me/918861505754",
  email: "mangaloretaxicabservices@gmail.com",
  emailHref: "mailto:mangaloretaxicabservices@gmail.com",
  instagramUrl: "https://www.instagram.com/taxiservicesmangalore_travels",
  instagramHandle: "@taxiservicesmangalore_travels",
  availability: "24/7",
  // TODO(owner): Replace with your exact Google Business Profile share & embed URL if preferred.
  googleMapsOpenUrl:
    "https://www.google.com/maps/search/?api=1&query=Ground+Floor+GHS+Opposite+Tara+Clinic+Hampankatta+Mangalore+575001",
  googleMapsEmbedUrl:
    "https://maps.google.com/maps?q=Ground%20Floor,%20GHS,%20Opposite%20Tara%20Clinic,%20Hampankatta,%20Mangalore%20575001&t=&z=16&ie=UTF8&iwloc=&output=embed",
  logo: {
    src: "/images/tsm-travels-logo.webp",
    width: 500,
    height: 167,
    alt: "TSM Travels — Taxi Services Mangalore logo",
  },
  heroPhoto: {
    src: "/images/cars/7.jpeg" as string | null,
    expectedPath: "/public/images/cars/7.jpeg",
    alt: "TSM Travels Mangalore KA-19 taxi fleet ready for pickup",
    caption: "TSM Travels vehicle fleet in Mangalore",
  },
} as const;

export function buildWhatsAppUrl(message?: string): string {
  if (!message || !message.trim()) {
    return BUSINESS.whatsappUrl;
  }
  return `${BUSINESS.whatsappUrl}?text=${encodeURIComponent(message.trim())}`;
}

export interface NavLinkItem {
  label: string;
  href: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: "Home", href: "/" },
  { label: "Fleet", href: "/fleet" },
  { label: "Airport Taxi", href: "/airport-taxi-mangalore" },
  { label: "Outstation", href: "/outstation-taxi-mangalore" },
  { label: "Tours", href: "/mangalore-to-coorg-taxi" },
  { label: "Contact", href: "/contact" },
];
