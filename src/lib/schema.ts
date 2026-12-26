import { BUSINESS } from "@/data/business";
import type { FaqItem } from "@/data/faqs";

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function buildLocalBusinessSchema(pagePath = "/") {
  const url =
    pagePath === "/" ? BUSINESS.domain : `${BUSINESS.domain}${pagePath}`;

  return {
    "@context": "https://schema.org",
    "@type": ["TaxiService", "LocalBusiness"],
    "@id": `${BUSINESS.domain}/#business`,
    name: BUSINESS.fullName,
    alternateName: BUSINESS.name,
    url,
    telephone: BUSINESS.phoneDisplay,
    email: BUSINESS.email,
    image: `${BUSINESS.domain}${BUSINESS.logo.src}`,
    logo: `${BUSINESS.domain}${BUSINESS.logo.src}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS.address.streetAddress,
      addressLocality: BUSINESS.address.addressLocality,
      addressRegion: BUSINESS.address.addressRegion,
      postalCode: BUSINESS.address.postalCode,
      addressCountry: BUSINESS.address.addressCountry,
    },
    areaServed: [
      { "@type": "City", name: "Mangalore" },
      { "@type": "Place", name: "Hampankatta, Mangalore" },
      { "@type": "Place", name: "Mangalore International Airport (IXE), Bajpe" },
      { "@type": "Place", name: "Surathkal" },
      { "@type": "Place", name: "Ullal" },
      { "@type": "City", name: "Udupi" },
      { "@type": "Place", name: "Manipal" },
      { "@type": "AdministrativeArea", name: "Coorg (Kodagu)" },
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "00:00",
        closes: "23:59",
      },
    ],
    sameAs: [BUSINESS.instagramUrl],
  };
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item:
        item.path === "/"
          ? BUSINESS.domain
          : `${BUSINESS.domain}${item.path}`,
    })),
  };
}

export function buildFaqSchema(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
