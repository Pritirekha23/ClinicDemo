import { ChevronDown, Quote, Star } from 'lucide-react';
import { FAQS, TESTIMONIALS } from '../data/clinicData';
import { RevealBlock, SectionHeader } from '../components/MotionPrimitives';

export default function TestimonialsAndFaqSection() {
  return (
    <section aria-labelledby="reviews-faq-heading" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Patient Stories & FAQs"
          title="Trusted by Families Across the City"
          highlight="Trusted"
          headingId="reviews-faq-heading"
          description="Hear what first-time and long-term patients say about their gentle, anxiety-free dental visits."
        />

        {/* Patient Testimonials */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((review, idx) => (
            <RevealBlock key={review.name} delay={idx * 0.1}>
              <figure className="flex h-full flex-col justify-between rounded-3xl border border-white/90 bg-white/80 p-6 shadow-sm backdrop-blur-xl">
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex text-amber-400" aria-label={`${review.rating} out of 5 stars`}>
                      {[...Array(review.rating)].map((_, starIdx) => (
                        <Star key={starIdx} className="h-4 w-4 fill-current" aria-hidden="true" />
                      ))}
                    </div>
                    <Quote className="h-5 w-5 text-violet-300" aria-hidden="true" />
                  </div>
                  <blockquote className="mt-4 text-sm leading-relaxed text-slate-700">
                    &ldquo;{review.quote}&rdquo;
                  </blockquote>
                </div>

                <figcaption className="mt-5 border-t border-slate-100 pt-4">
                  <p className="text-sm font-bold text-slate-900">{review.name}</p>
                  <p className="text-xs font-semibold text-indigo-700">{review.treatment}</p>
                </figcaption>
              </figure>
            </RevealBlock>
          ))}
        </div>

        {/* Native Exclusive <details> FAQ Accordion */}
        <RevealBlock delay={0.2}>
          <div className="mx-auto mt-16 max-w-3xl">
            <h3 className="text-center font-[family-name:var(--font-display)] text-2xl font-semibold text-slate-900">
              Frequently Asked Questions
            </h3>
            <div className="mt-6 space-y-3">
              {FAQS.map((faq) => (
                <details
                  key={faq.question}
                  name="dental-faq"
                  className="group rounded-2xl border border-white/90 bg-white/80 px-5 py-4 shadow-xs backdrop-blur-xl transition hover:border-indigo-200"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-slate-900 sm:text-base">
                    <span>{faq.question}</span>
                    <ChevronDown
                      className="h-5 w-5 shrink-0 text-indigo-700 transition-transform duration-500 group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="mt-3 border-t border-slate-100 pt-3 text-sm leading-relaxed text-slate-600">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
