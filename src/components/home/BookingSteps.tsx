import {
  HeadingReveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/StaggerReveal";

const STEPS = [
  {
    number: "01",
    title: "Send trip details",
    description:
      "Call +91 8861505754, message on WhatsApp or use the enquiry box above with your pickup, drop, date and passenger count.",
  },
  {
    number: "02",
    title: "Get fare and car confirmed",
    description:
      "We tell you the exact fare terms and confirm your Sedan, Ertiga, Innova Crysta, Tempo Traveller or bus before you start.",
  },
  {
    number: "03",
    title: "Travel",
    description:
      "Your driver arrives on time at your home, hotel, railway station or Mangalore Airport (IXE).",
  },
];

export function BookingSteps() {
  return (
    <section
      aria-labelledby="booking-steps-heading"
      className="tsm-bg-grid bg-mist py-14 sm:py-18"
    >
      <div className="w-full px-5 sm:px-8 lg:px-14 xl:px-20 2xl:px-28">
        <HeadingReveal className="max-w-[58ch]">
          <h2
            id="booking-steps-heading"
            className="font-heading text-2xl font-bold text-ink sm:text-[32px]"
          >
            How booking works
          </h2>
          <p className="mt-2 text-base text-ink-muted">
            Three straightforward steps with no app downloads or account logins.
          </p>
        </HeadingReveal>

        <div className="relative mt-9">
          {/* Connecting progress hairline across desktop steps */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-6 right-6 top-6 hidden h-[2px] border-t-2 border-dashed border-border-subtle md:block"
          />

          <StaggerContainer
            as="ol"
            stagger={0.09}
            className="relative grid gap-6 md:grid-cols-3 md:gap-8"
          >
            {STEPS.map((step) => (
              <StaggerItem
                key={step.number}
                as="li"
                y={14}
                className="flex flex-col rounded-2xl border border-transparent bg-white p-6 shadow-[var(--shadow-card)]"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-navy-950 font-heading text-base font-bold tabular-nums text-white shadow-xs">
                  {step.number}
                </span>
                <h3 className="mt-4 font-heading text-lg font-semibold text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-[15px]">
                  {step.description}
                </p>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
