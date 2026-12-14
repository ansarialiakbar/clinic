import { Quote, Star } from "lucide-react";
import { clinicConfig } from "@/config/clinic";
import { Reveal } from "@/components/Reveal";

/**
 * 8. Patient Reviews
 * Renders testimonial cards from clinicConfig and shows a subtle
 * "Sample review" badge whenever `sample: true`.
 */
export function Testimonials() {
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="border-b border-slate-200/80 bg-slate-100 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-primary sm:text-sm">
            {clinicConfig.testimonialsSection.eyebrow}
          </p>
          <h2
            id="reviews-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl"
          >
            {clinicConfig.testimonialsSection.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            {clinicConfig.testimonialsSection.subtitle}
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {clinicConfig.testimonials.map((review, idx) => (
            <Reveal key={review.name} delayMs={idx * 70}>
              <article className="flex h-full flex-col rounded-2xl border border-secondary/20 bg-gradient-to-b from-white via-white to-secondary/[0.07] p-6 shadow-sm">
                <div className="flex items-center justify-between gap-2">
                  <div
                    className="flex items-center gap-0.5 text-amber-500"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-current"
                        aria-hidden="true"
                      />
                    ))}
                  </div>

                  {review.sample && (
                    <span className="rounded-full border border-primary/20 bg-primary/10 px-2.5 py-0.5 text-[11px] font-semibold text-primary">
                      {clinicConfig.testimonialsSection.sampleBadgeLabel}
                    </span>
                  )}
                </div>

                <div className="mt-4 flex-1">
                  <Quote
                    className="mb-2 h-5 w-5 text-primary/35"
                    aria-hidden="true"
                  />
                  <p className="text-sm leading-relaxed text-slate-700">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>

                <footer className="mt-5 border-t border-secondary/15 pt-4">
                  <p className="text-sm font-bold text-slate-900">
                    {review.name}
                  </p>
                  <p className="text-xs text-slate-500">
                    {review.treatment} • {review.location}
                  </p>
                </footer>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
