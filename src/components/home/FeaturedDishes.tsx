import Link from "next/link";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { FEATURED_DISHES } from "@/lib/menu-data";

export function FeaturedDishes() {
  return (
    <section className="section-padding bg-charcoal">
      <AnimateOnScroll className="mx-auto mb-16 max-w-7xl text-center">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-gold">
          Signature Dishes
        </p>
        <h2 className="font-serif text-4xl text-white md:text-5xl">From Our Kitchen</h2>
      </AnimateOnScroll>

      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-3">
        {FEATURED_DISHES.map((dish, i) => (
          <AnimateOnScroll key={dish.name} delay={i * 0.1}>
            <article className="card-lift group overflow-hidden rounded-sm bg-charcoal-light shadow-card">
              <div
                className={`relative h-72 bg-gradient-to-br ${dish.gradient}`}
              >
                <div className="dish-image-gradient absolute inset-0" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="font-serif text-2xl text-white">{dish.name}</h3>
                </div>
              </div>
              <div className="p-6">
                <p className="mb-4 text-sm leading-relaxed text-cream/80">
                  {dish.description}
                </p>
                <p className="font-serif text-xl text-gold">{dish.price}</p>
              </div>
            </article>
          </AnimateOnScroll>
        ))}
      </div>

      <AnimateOnScroll className="mt-12 text-center">
        <Link href="/menu" className="btn-outline-gold">
          View Full Menu
        </Link>
      </AnimateOnScroll>
    </section>
  );
}
