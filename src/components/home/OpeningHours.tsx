import Link from "next/link";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { OPENING_HOURS } from "@/lib/constants";

export function OpeningHours() {
  return (
    <section className="section-padding bg-charcoal-light">
      <div className="mx-auto max-w-4xl text-center">
        <AnimateOnScroll>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-gold">
            Visit Us
          </p>
          <h2 className="mb-12 font-serif text-4xl text-white md:text-5xl">
            Opening Hours
          </h2>
        </AnimateOnScroll>

        <AnimateOnScroll delay={0.1}>
          <div className="mb-8 space-y-4">
            {OPENING_HOURS.map((slot) => (
              <div
                key={slot.days}
                className="flex flex-col items-center justify-between gap-1 border-b border-cream/10 pb-4 sm:flex-row"
              >
                <span className="font-medium text-white">{slot.days}</span>
                <span className="text-cream/80">{slot.hours}</span>
              </div>
            ))}
          </div>
          <p className="mb-10 text-sm italic text-cream/60">
            Kitchen closes 30 mins before closing time.
          </p>
          <Link href="/reservations" className="btn-primary">
            Book a Table
          </Link>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
