import Link from "next/link";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";

export function PrivateDining() {
  return (
    <section className="relative overflow-hidden bg-charcoal-light py-20 md:py-24">
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `radial-gradient(circle at 0% 50%, rgba(212, 168, 83, 0.3) 0%, transparent 50%)`,
        }}
      />
      <AnimateOnScroll className="relative mx-auto max-w-4xl px-6 text-center md:px-12">
        <h2 className="mb-6 font-serif text-3xl text-white md:text-4xl">
          Hosting a Special Occasion?
        </h2>
        <p className="mb-8 text-lg leading-relaxed text-cream/85">
          We cater for private dining, birthdays, anniversaries and corporate events.
          Get in touch to discuss your requirements.
        </p>
        <Link href="/contact" className="btn-primary">
          Enquire Now
        </Link>
      </AnimateOnScroll>
    </section>
  );
}
