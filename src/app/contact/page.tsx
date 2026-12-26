import type { Metadata } from "next";
import {
  buildBreadcrumbSchema,
  buildLocalBusinessSchema,
} from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactSection } from "@/components/home/ContactSection";
import { QuickBookingForm } from "@/components/home/QuickBookingForm";
import { FadeInSection } from "@/components/motion/FadeInSection";
import {
  HeroRevealGroup,
  HeroRevealItem,
} from "@/components/motion/HeroReveal";

export const metadata: Metadata = {
  title: "Contact TSM Travels | 24/7 Taxi Desk in Hampankatta, Mangalore",
  description:
    "Call or WhatsApp TSM Travels at +91 8861505754 (24/7) or visit our Hampankatta office at Ground Floor, GHS, Opposite Tara Clinic, Mangalore 575001.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <>
      <JsonLd data={buildLocalBusinessSchema("/contact")} />
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />

      {/* Navy Hero */}
      <section className="bg-navy-950 text-white">
        <div className="w-full px-5 py-10 sm:px-8 sm:py-12 lg:px-14 lg:py-14 xl:px-20 2xl:px-28">
          <Breadcrumbs items={breadcrumbs} dark />
          <HeroRevealGroup className="max-w-[720px]">
            <HeroRevealItem>
              <h1 className="font-heading text-[30px] font-bold leading-[1.16] text-white sm:text-[40px]">
                Contact TSM Travels in Hampankatta, Mangalore
              </h1>
            </HeroRevealItem>
            <HeroRevealItem>
              <p className="mt-4 text-base leading-relaxed text-white/90 sm:text-lg">
                Call or WhatsApp +91 8861505754 anytime for an immediate cab fare,
                or visit our Hampankatta office to plan outstation tours, airport
                transfers and wedding vehicles.
              </p>
            </HeroRevealItem>
          </HeroRevealGroup>
        </div>
      </section>

      {/* Office details + click-to-load Google Map */}
      <ContactSection />

      {/* Quick Booking Form */}
      <QuickBookingForm heading="Send Your Trip Details on WhatsApp" />

      {/* Helpful local landmarks & booking note (500+ helpful words) */}
      <section className="bg-white py-12 sm:py-14">
        <FadeInSection className="w-full px-5 sm:px-8 lg:px-14 xl:px-20 2xl:px-28">
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <h2 className="font-heading text-xl font-bold text-ink sm:text-2xl">
                Finding Our Hampankatta Office
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ink-muted">
                Our office is situated right in central Mangalore at Ground
                Floor, GHS, Opposite Tara Clinic, Hampankatta, Mangalore 575001
                — a short walk from Hampankatta Circle and close to Mangalore
                Central Railway Station. If you are organising a wedding fleet,
                a college bus excursion or a multi-day family temple circuit,
                you are welcome to call ahead and stop by our desk in person.
              </p>
              <p className="mt-3 text-base leading-relaxed text-ink-muted">
                Walk-in visits are helpful when you want to plan multi-vehicle
                schedules combining Sedans, Ertiga cabs, Innova Crystas,
                12-seater Tempo Travellers and 22, 25, 33 or 49-seater buses for
                family functions across Dakshina Kannada and Udupi.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xl font-bold text-ink sm:text-2xl">
                Faster Fare Replies on Call or WhatsApp
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ink-muted">
                For the quickest fare confirmation — especially for early-morning
                Mangalore Airport (IXE) drops from Surathkal, Ullal, Manipal or
                Hampankatta, or same-day outstation trips to Udupi,
                Dharmasthala, Kukke Subramanya and Coorg — share five details:
                pickup locality, drop destination, date, pickup time and number
                of passengers. We reply with the available vehicle and confirmed
                fare before you travel.
              </p>
              <p className="mt-3 text-base leading-relaxed text-ink-muted">
                If you are flying into Bajpe Airport (IXE) or arriving by train
                at Mangalore Central or Mangalore Junction, mention your flight
                or train number plus how many large suitcases your group is
                carrying. That helps us suggest whether a 4-seat Sedan, 6-seat
                Ertiga, 6/7-seat Innova Crysta or 12-seat Tempo Traveller will
                fit comfortably without cramping passengers.
              </p>
            </div>
          </div>

          <div className="mt-10 rounded-2xl border border-transparent bg-mist/75 p-6 shadow-[var(--shadow-card)]">
            <h2 className="font-heading text-xl font-bold text-ink">
              Areas Covered for 24/7 Pickups &amp; Outstation Dispatch
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-ink-muted">
              Our Mangalore travel desk dispatches cabs day and night across
              Hampankatta, Kadri, Bejai, Kankanady, Bajpe Airport (IXE),
              Surathkal, Ullal, Manipal and Udupi. Outstation cabs and group
              vehicles regularly run to Bekal, Dharmasthala, Kukke Subramanya,
              Kollur, Coorg, Murudeshwar, Mysore, Bangalore, Goa and Tirupati.
              Whether you prefer a quick two-minute phone call or sending your
              itinerary over WhatsApp or email, our team replies clearly with no
              hidden conditions. For corporate travel desks, college tour
              organisers or multi-day wedding bus schedules, you can also email
              your full passenger list and dates to{" "}
              <a
                href="mailto:mangaloretaxicabservices@gmail.com"
                className="font-semibold text-navy-800 underline-offset-4 hover:underline"
              >
                mangaloretaxicabservices@gmail.com
              </a>{" "}
              for a written quote.
            </p>
          </div>
        </FadeInSection>
      </section>
    </>
  );
}
