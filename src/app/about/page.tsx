import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { VALUES, TEAM } from "@/lib/menu-data";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "The story of The Anchor — family-run seafood and grill restaurant in Carrickfergus since 2008.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero title="Our Story" />

      <section className="section-padding bg-cream text-charcoal">
        <div className="mx-auto max-w-3xl">
          <AnimateOnScroll>
            <p className="text-lg leading-relaxed text-charcoal/85 md:text-xl">
              The Anchor was founded in 2008 by the McAllister family, who wanted to
              bring proper, honest seafood cooking to Carrickfergus. What started as a
              small harbour-side café has grown into one of the most loved restaurants
              on the Antrim Coast — a place where locals gather and visitors discover
              the true taste of our waters.
            </p>
            <p className="mt-6 text-lg leading-relaxed text-charcoal/85 md:text-xl">
              Every morning, our kitchen team works with suppliers from across County
              Antrim — fishermen who know these waters, farmers who understand our
              seasons, bakers who craft the bread that arrives warm at your table. We
              don&apos;t chase trends. We cook what&apos;s good, what&apos;s fresh, and what
              honours the harbour outside our window.
            </p>
            <p className="mt-6 text-lg leading-relaxed text-charcoal/85 md:text-xl">
              Today, Daniel McAllister leads our kitchen while Claire Hughes welcomes
              every guest through our doors. The Anchor remains a family business at
              heart — and we hope you feel that from your first bite to your last.
            </p>
          </AnimateOnScroll>
        </div>
      </section>

      <section className="section-padding bg-charcoal">
        <AnimateOnScroll className="mx-auto mb-16 max-w-7xl text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-gold">
            What We Stand For
          </p>
          <h2 className="font-serif text-4xl text-white md:text-5xl">Our Values</h2>
        </AnimateOnScroll>

        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-3">
          {VALUES.map((value, i) => (
            <AnimateOnScroll key={value.title} delay={i * 0.1}>
              <article className="card-lift h-full rounded-sm border border-cream/10 bg-charcoal-light p-8 text-center shadow-card">
                <span className="text-4xl" role="img" aria-hidden>
                  {value.icon}
                </span>
                <h3 className="mt-4 font-serif text-2xl text-white">{value.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-cream/80">
                  {value.description}
                </p>
              </article>
            </AnimateOnScroll>
          ))}
        </div>
      </section>

      <section className="section-padding bg-charcoal-light">
        <AnimateOnScroll className="mx-auto mb-16 max-w-7xl text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-gold">
            The People Behind The Plates
          </p>
          <h2 className="font-serif text-4xl text-white md:text-5xl">Meet the Team</h2>
        </AnimateOnScroll>

        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-3">
          {TEAM.map((member, i) => (
            <AnimateOnScroll key={member.name} delay={i * 0.1}>
              <article className="text-center">
                <div className="mx-auto mb-6 flex h-32 w-32 items-center justify-center rounded-full bg-gradient-to-br from-gold/30 to-charcoal-light border-2 border-gold/40">
                  <span className="font-serif text-3xl text-gold">{member.initials}</span>
                </div>
                <h3 className="font-serif text-2xl text-white">{member.name}</h3>
                <p className="mt-1 text-sm font-semibold uppercase tracking-wider text-gold">
                  {member.role}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-cream/80">{member.bio}</p>
              </article>
            </AnimateOnScroll>
          ))}
        </div>
      </section>

      <section className="border-y border-cream/10 bg-charcoal py-16">
        <AnimateOnScroll className="mx-auto max-w-7xl px-6 text-center md:px-12">
          <p className="mb-8 text-xs font-semibold uppercase tracking-[0.3em] text-cream/50">
            As Featured In
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
            {["Belfast Telegraph", "NI Food & Drink", "Coast Magazine", "Visit Belfast"].map(
              (name) => (
                <div
                  key={name}
                  className="rounded-sm border border-cream/10 px-8 py-4 font-serif text-lg text-cream/40"
                >
                  {name}
                </div>
              )
            )}
          </div>
        </AnimateOnScroll>
      </section>

      <section className="section-padding bg-charcoal text-center">
        <AnimateOnScroll>
          <h2 className="mb-4 font-serif text-3xl text-white">Ready to Visit?</h2>
          <p className="mb-8 text-cream/80">
            We&apos;d love to welcome you to The Anchor.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/reservations" className="btn-primary">
              Book a Table
            </Link>
            <Link href="/menu" className="btn-outline-gold">
              View Our Menu
            </Link>
          </div>
        </AnimateOnScroll>
      </section>
    </>
  );
}
