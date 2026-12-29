import type { Metadata } from "next";
import { HOME_FAQS } from "@/data/faqs";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildLocalBusinessSchema,
} from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { HeroSection } from "@/components/home/HeroSection";
import { TopHighlightsStrip } from "@/components/home/TopHighlightsStrip";
import { PopularPlacesArchSection } from "@/components/home/PopularPlacesArchSection";
import { MangaloreLandmarkSection } from "@/components/home/MangaloreLandmarkSection";
import { MangaloreVideoGlimpsesSection } from "@/components/home/MangaloreVideoGlimpsesSection";
import { StatsBentoSection } from "@/components/home/StatsBentoSection";
import { GroupSizeSeatFinder } from "@/components/home/GroupSizeSeatFinder";
import { FleetShowcase } from "@/components/home/FleetShowcase";
import { CrossedMarqueeSection } from "@/components/home/CrossedMarqueeSection";
import { ServicesList } from "@/components/home/ServicesList";
import { ReviewsSection } from "@/components/home/ReviewsSection";
import { AirportBannerSection } from "@/components/home/AirportBannerSection";
import { WhyTsmSection } from "@/components/home/WhyTsmSection";
import { DestinationsShowcase } from "@/components/home/DestinationsShowcase";
import { RouteBoard } from "@/components/home/RouteBoard";
import { BookingSteps } from "@/components/home/BookingSteps";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ContactSection } from "@/components/home/ContactSection";
import { FooterCtaBanner } from "@/components/home/FooterCtaBanner";

export const metadata: Metadata = {
  title: {
    absolute:
      "Taxi Service in Mangalore | Airport & Outstation Cabs | TSM Travels",
  },
  description:
    "Book a cab in Mangalore with TSM Travels. Airport pickup, outstation trips, Innova, Tempo Traveller and bus hire. Call or WhatsApp +91 8861505754.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  const businessSchema = buildLocalBusinessSchema("/");
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
  ]);
  const faqSchema = buildFaqSchema(HOME_FAQS);

  return (
    <>
      <JsonLd data={businessSchema} />
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={faqSchema} />

      {/* Band 1: Interactive "Your road starts in Mangalore" Hero with SVG Route Map & Glass Booking Bar */}
      <HeroSection />

      {/* 3-Card Top Highlights Strip (Direct Drop, Experienced Local Drivers, 4 to 49 Seat Fleet) */}
      <TopHighlightsStrip />

      {/* Band 2: Left Intro + 4 Rounded-Arch Mangalore Destination Cards */}
      <PopularPlacesArchSection />

      {/* Band 3: Interactive Editorial Gallery + Local Desk Story & Checkpoints */}
      <MangaloreLandmarkSection />

      {/* Creative Cinema Reel Slider: Mangalore Culture, Temples & Landmarks Video Glimpses */}
      <MangaloreVideoGlimpsesSection />

      {/* Asymmetric Bento Metrics Section (15+ Years, 2K Clients, 3K+ Destinations, 24/7 Support, 4-49 Seats) */}
      <StatsBentoSection />

      {/* Interactive Seat-Capacity Picker: "How many people are travelling?" */}
      <GroupSizeSeatFinder />

      {/* Band 4: Mist Section — Vehicles by Group Size (Real KA-19 Fleet Photos + Filter) */}
      <FleetShowcase />

      {/* Crossed Navy & Red Marquee Ribbons with Center Taxi Badge */}
      <CrossedMarqueeSection />

      {/* Band 5: Rounded Mist Showcase (5 Service Tiles) + 2-Col Services Directory */}
      <ServicesList />

      {/* Reviews slot (hidden until real reviews are added) */}
      <ReviewsSection />

      {/* Band 6: Bold Royal-Navy Airport Banner + Overlapping 4-Column White Verified Facts Bar */}
      <AirportBannerSection />

      {/* Band 7: Split Why Choose TSM (2x2 White Icon Cards Left + Dual Circular Fleet Collage Right) */}
      <WhyTsmSection />

      {/* Band 9: Featured Mangalore Temples & Coastal Destinations Cards */}
      <DestinationsShowcase />

      {/* Popular Outstation Routes Road-Sign Distance Board */}
      <RouteBoard />

      {/* How Booking Works (3 Steps) */}
      <BookingSteps />

      {/* FAQ Accordion */}
      <FaqAccordion faqs={HOME_FAQS} />

      {/* Contact & Click-to-Load Hampankatta Map */}
      {/* <ContactSection /> */}

      {/* Band 10: Dual Side-by-Side Rounded Navy + Red Visual CTA Cards above Footer */}
      <FooterCtaBanner />
    </>
  );
}
