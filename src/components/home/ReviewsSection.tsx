import { REVIEWS } from "@/data/reviews";
import { FadeInSection } from "@/components/motion/FadeInSection";

/**
 * Customer reviews section.
 * Intentionally renders nothing until real, verified customer reviews are added in src/data/reviews.ts.
 */
export function ReviewsSection() {
  if (REVIEWS.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="reviews-heading"
      className="bg-mist py-14 sm:py-16"
    >
      <FadeInSection className="w-full px-5 sm:px-8 lg:px-14 xl:px-20 2xl:px-28">
        <div className="max-w-[58ch]">
          <h2
            id="reviews-heading"
            className="font-heading text-2xl font-bold text-ink sm:text-[32px]"
          >
            What travellers say
          </h2>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {REVIEWS.map((review) => (
            <figure
              key={review.id}
              className="flex flex-col justify-between rounded-xl border border-border-subtle bg-white p-6 shadow-card"
            >
              <blockquote className="text-sm leading-relaxed text-ink sm:text-base">
                “{review.quote}”
              </blockquote>
              <figcaption className="mt-4 border-t border-border-subtle pt-3 text-sm">
                <span className="font-heading font-semibold text-ink">
                  {review.author}
                </span>
                <span className="block text-xs text-ink-muted">
                  {review.trip}
                  {review.date ? ` · ${review.date}` : ""}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </FadeInSection>
    </section>
  );
}
