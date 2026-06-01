import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { ContactForm } from "@/components/contact/ContactForm";
import { SITE, FOOTER_HOURS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Find Us",
  description: "Contact The Anchor restaurant in Carrickfergus. Address, phone, email and opening hours.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero title="Find Us" subtitle="We'd love to hear from you" />

      <section className="section-padding bg-charcoal">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
          <AnimateOnScroll>
            <h2 className="mb-6 font-serif text-2xl text-white">Send Us a Message</h2>
            <ContactForm />
          </AnimateOnScroll>

          <AnimateOnScroll delay={0.15}>
            <div className="space-y-8">
              <div className="rounded-sm border border-cream/10 bg-charcoal-light p-8">
                <h3 className="mb-6 font-serif text-xl text-white">Contact Details</h3>
                <address className="space-y-4 not-italic text-cream/85">
                  <p>
                    <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-gold">
                      Address
                    </span>
                    {SITE.address}
                  </p>
                  <p>
                    <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-gold">
                      Phone
                    </span>
                    <a
                      href={`tel:${SITE.phone.replace(/\s/g, "")}`}
                      className="transition-colors hover:text-gold"
                    >
                      {SITE.phone}
                    </a>
                  </p>
                  <p>
                    <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-gold">
                      Email
                    </span>
                    <a
                      href={`mailto:${SITE.email}`}
                      className="transition-colors hover:text-gold"
                    >
                      {SITE.email}
                    </a>
                  </p>
                </address>

                <div className="mt-8 border-t border-cream/10 pt-8">
                  <h4 className="mb-4 font-serif text-lg text-white">Opening Hours</h4>
                  <ul className="space-y-2 text-sm text-cream/80">
                    {FOOTER_HOURS.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="gradient-ocean flex min-h-[280px] flex-col items-center justify-center rounded-sm border border-cream/10 p-8 text-center">
                <p className="mb-4 font-serif text-xl text-white">Find Us on the Harbour</p>
                <p className="mb-6 max-w-sm text-sm text-cream/70">
                  Located on Harbour Walk with stunning views across Carrickfergus Marina
                </p>
                <a
                  href="https://maps.google.com/?q=14+Harbour+Walk+Carrickfergus+BT38+8BJ"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-gold text-sm"
                >
                  Find us on Google Maps
                </a>
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </section>
    </>
  );
}
