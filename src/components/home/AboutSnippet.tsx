import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";

export function AboutSnippet() {
  return (
    <section className="section-padding bg-cream text-charcoal">
      <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-2 lg:items-center">
        <AnimateOnScroll>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-gold-dark">
            Welcome to The Anchor
          </p>
          <h2 className="mb-6 font-serif text-3xl text-charcoal md:text-4xl lg:text-5xl">
            A Carrickfergus Institution
          </h2>
          <p className="text-lg leading-relaxed text-charcoal/80">
            Family run since 2008, The Anchor has been serving the freshest locally
            sourced seafood to the people of Carrickfergus and beyond. Our chef
            sources ingredients daily from local suppliers and our menu changes
            with the seasons.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-charcoal/80">
            Whether you&apos;re joining us for a harbour-side lunch or a special
            evening meal, you&apos;ll find honest cooking, warm hospitality and
            views that remind you why we love this coast.
          </p>
        </AnimateOnScroll>

        <div className="grid gap-6 sm:grid-cols-2">
          <AnimateOnScroll delay={0.15}>
            <div className="card-lift border border-charcoal/10 bg-white p-8 shadow-card">
              <p className="font-serif text-4xl font-medium text-gold md:text-5xl">15+</p>
              <p className="mt-2 text-sm font-semibold uppercase tracking-wider text-charcoal">
                Years Serving Carrickfergus
              </p>
            </div>
          </AnimateOnScroll>
          <AnimateOnScroll delay={0.25}>
            <div className="card-lift border border-charcoal/10 bg-white p-8 shadow-card sm:mt-8">
              <p className="font-serif text-4xl font-medium text-gold md:text-5xl">100%</p>
              <p className="mt-2 text-sm font-semibold uppercase tracking-wider text-charcoal">
                Locally Sourced Ingredients
              </p>
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}
