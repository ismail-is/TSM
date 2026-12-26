import type { FaqItem } from "@/data/faqs";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildLocalBusinessSchema,
  type BreadcrumbItem,
} from "@/lib/schema";
import { ServiceRoutePageClient } from "@/components/ServiceRoutePageClient";

export interface PageFact {
  label: string;
  value: string;
}

export interface ContentSectionBlock {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface VehicleOptionRow {
  vehicle: string;
  seats: string;
  suitedFor: string;
  whatsappText: string;
}

export interface RelatedLinkItem {
  title: string;
  description: string;
  href: string;
}

export interface LandingPageContent {
  slug: string;
  breadcrumbLabel: string;
  eyebrow: string;
  h1: string;
  intro: string;
  whatsappPrefill: string;
  defaultTripType: "Local" | "Airport (IXE)" | "Outstation" | "Tour";
  defaultDrop?: string;
  defaultVehicle?: string;
  photoSrc?: string | null;
  photoLabel: string;
  photoExpectedPath: string;
  photoAlt: string;
  quickFacts: PageFact[];
  sections: ContentSectionBlock[];
  vehicleOptionsHeading: string;
  vehicleOptionsIntro: string;
  vehicleOptions: VehicleOptionRow[];
  faqs: FaqItem[];
  relatedHeading: string;
  relatedLinks: RelatedLinkItem[];
}

export function ServiceRoutePageView({
  content,
}: {
  content: LandingPageContent;
}) {
  const breadcrumbs: BreadcrumbItem[] = [
    { name: "Home", path: "/" },
    { name: content.breadcrumbLabel, path: content.slug },
  ];

  return (
    <ServiceRoutePageClient
      content={content}
      businessSchema={buildLocalBusinessSchema(content.slug)}
      breadcrumbSchema={buildBreadcrumbSchema(breadcrumbs)}
      faqSchema={buildFaqSchema(content.faqs)}
    />
  );
}
