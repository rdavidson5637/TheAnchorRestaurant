import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { TESTIMONIALS } from "@/lib/menu-data";

function StarRating() {
  return (
    <div className="flex gap-0.5 text-gold" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} className="h-4 w-4 fill-current" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export function Testimonials() {
  return (
    <section className="section-padding bg-charcoal">
      <AnimateOnScroll className="mx-auto mb-16 max-w-7xl text-center">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-gold">
          Guest Reviews
        </p>
        <h2 className="font-serif text-4xl text-white md:text-5xl">
          What Our Guests Say
        </h2>
      </AnimateOnScroll>

      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-3">
        {TESTIMONIALS.map((review, i) => (
          <AnimateOnScroll key={review.author} delay={i * 0.1}>
            <article className="card-lift flex h-full flex-col rounded-sm border border-cream/10 bg-charcoal-light p-8 shadow-card">
              <StarRating />
              <p className="my-6 flex-grow text-sm leading-relaxed text-cream/90">
                &ldquo;{review.text}&rdquo;
              </p>
              <div className="border-t border-cream/10 pt-4">
                <p className="font-semibold text-white">{review.author}</p>
                <p className="text-xs text-cream/50">{review.date}</p>
              </div>
            </article>
          </AnimateOnScroll>
        ))}
      </div>
    </section>
  );
}
