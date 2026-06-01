"use client";

import { motion } from "framer-motion";

interface PageHeroProps {
  title: string;
  subtitle?: string;
}

export function PageHero({ title, subtitle }: PageHeroProps) {
  return (
    <section className="relative flex min-h-[45vh] items-center justify-center overflow-hidden pt-24">
      <div className="gradient-ocean absolute inset-0" />
      <div className="gradient-hero-overlay absolute inset-0" />

      <div className="relative z-10 mx-auto max-w-4xl px-6 py-20 text-center md:px-12">
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-4xl text-white md:text-5xl lg:text-6xl"
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mx-auto mt-4 max-w-2xl text-lg text-cream/85"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  );
}
