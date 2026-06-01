import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { BookingForm } from "@/components/reservations/BookingForm";
import { SITE, FOOTER_HOURS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Book a Table",
  description: "Reserve your table at The Anchor, Carrickfergus. Book online or call us.",
};

export default function ReservationsPage() {
  return (
    <>
      <PageHero title="Book a Table" />

      <section className="section-padding bg-charcoal">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-5">
          <AnimateOnScroll className="lg:col-span-3">
            <BookingForm />
          </AnimateOnScroll>

          <AnimateOnScroll delay={0.15} className="lg:col-span-2">
            <div className="sticky top-28 space-y-8">
              <div className="rounded-sm border border-gold/20 bg-charcoal-light p-8">
                <h3 className="mb-4 font-serif text-xl text-white">Booking Information</h3>
                <p className="text-sm leading-relaxed text-cream/85">
                  Bookings are confirmed by phone or email within 2 hours. For parties
                  of 8 or more please call us directly. Cancellations must be made 24
                  hours in advance.
                </p>
              </div>

              <div className="rounded-sm border border-cream/10 bg-charcoal-light p-8 text-center">
                <p className="mb-2 text-sm uppercase tracking-wider text-cream/60">
                  Prefer to call?
                </p>
                <a
                  href={`tel:${SITE.phone.replace(/\s/g, "")}`}
                  className="font-serif text-3xl text-gold transition-colors hover:text-gold-light"
                >
                  {SITE.phone}
                </a>
              </div>

              <div className="rounded-sm border border-cream/10 bg-charcoal-light p-8">
                <h3 className="mb-4 font-serif text-lg text-white">Opening Hours</h3>
                <ul className="space-y-2 text-sm text-cream/80">
                  {FOOTER_HOURS.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </section>
    </>
  );
}
