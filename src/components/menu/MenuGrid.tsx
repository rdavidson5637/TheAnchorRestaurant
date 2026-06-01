"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { MENU_ITEMS, DRINKS_SECTION, type MenuCategory } from "@/lib/menu-data";

type FilterTab = "all" | MenuCategory;

const TABS: { id: FilterTab; label: string }[] = [
  { id: "all", label: "All" },
  { id: "starters", label: "Starters" },
  { id: "mains", label: "Mains" },
  { id: "desserts", label: "Desserts" },
  { id: "drinks", label: "Drinks" },
];

export function MenuGrid() {
  const [activeTab, setActiveTab] = useState<FilterTab>("all");

  const filteredItems =
    activeTab === "all"
      ? MENU_ITEMS
      : activeTab === "drinks"
        ? []
        : MENU_ITEMS.filter((item) => item.category === activeTab);

  const showDrinks = activeTab === "all" || activeTab === "drinks";

  return (
    <section className="section-padding bg-charcoal">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-wrap justify-center gap-2 md:gap-4">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-sm px-5 py-2.5 text-sm font-semibold uppercase tracking-wider transition-all duration-300 ${
                activeTab === tab.id
                  ? "bg-gold text-charcoal"
                  : "border border-cream/20 text-cream/80 hover:border-gold hover:text-gold"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
          >
            {filteredItems.length > 0 && (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filteredItems.map((item, i) => (
                  <AnimateOnScroll key={item.id} delay={(i % 3) * 0.05}>
                    <article className="card-lift flex h-full flex-col rounded-sm border border-cream/10 bg-charcoal-light p-6 shadow-card">
                      <div className="mb-3 flex items-start justify-between gap-4">
                        <h3 className="font-serif text-xl text-white">{item.name}</h3>
                        <span className="shrink-0 font-serif text-lg text-gold">
                          {item.price}
                        </span>
                      </div>
                      <p className="mb-4 flex-grow text-sm leading-relaxed text-cream/75">
                        {item.description}
                      </p>
                      {item.tags && item.tags.length > 0 && (
                        <div className="flex gap-2">
                          {item.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-sm border border-gold/40 px-2 py-0.5 text-xs font-semibold text-gold"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </article>
                  </AnimateOnScroll>
                ))}
              </div>
            )}

            {showDrinks && (
              <AnimateOnScroll className="mt-12">
                <div className="card-lift rounded-sm border border-cream/10 bg-charcoal-light p-8 shadow-card md:p-10">
                  <h3 className="mb-6 font-serif text-2xl text-white">
                    {DRINKS_SECTION.title}
                  </h3>
                  <ul className="mb-6 space-y-3">
                    {DRINKS_SECTION.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-3 text-cream/85 before:h-1 before:w-1 before:rounded-full before:bg-gold before:content-['']"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                  <p className="text-sm italic text-cream/60">
                    {DRINKS_SECTION.note}
                  </p>
                </div>
              </AnimateOnScroll>
            )}
          </motion.div>
        </AnimatePresence>

        <AnimateOnScroll className="mt-16 rounded-sm border border-gold/20 bg-charcoal-light/50 p-6 text-center md:p-8">
          <p className="mb-2 text-sm text-cream/70">
            <strong className="text-cream">Allergen notice:</strong> Please inform
            your server of any allergies or dietary requirements. Full allergen
            information is available upon request.
          </p>
          <p className="mt-6 font-serif text-lg text-white">
            Table bookings recommended at weekends
          </p>
          <a href="/reservations" className="btn-primary mt-6 inline-flex">
            Book a Table
          </a>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
