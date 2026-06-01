"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { SITE, TIME_SLOTS, PARTY_SIZES } from "@/lib/constants";

export function BookingForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex min-h-[400px] flex-col items-center justify-center rounded-sm border border-gold/30 bg-charcoal-light p-12 text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", delay: 0.2 }}
          className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-gold/20"
        >
          <svg className="h-8 w-8 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </motion.div>
        <h3 className="font-serif text-2xl text-white">Thank You!</h3>
        <p className="mt-3 max-w-sm text-cream/85">
          We&apos;ll confirm your booking within 2 hours.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-8 text-sm text-gold underline-offset-4 hover:underline"
        >
          Make another booking
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block text-sm font-medium text-cream">
            Name *
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            className="w-full rounded-sm border border-cream/20 bg-charcoal px-4 py-3 text-cream placeholder:text-cream/40 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
            placeholder="Your full name"
          />
        </div>
        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-medium text-cream">
            Email *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="w-full rounded-sm border border-cream/20 bg-charcoal px-4 py-3 text-cream placeholder:text-cream/40 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
            placeholder="you@example.com"
          />
        </div>
      </div>

      <div>
        <label htmlFor="phone" className="mb-2 block text-sm font-medium text-cream">
          Phone *
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          required
          className="w-full rounded-sm border border-cream/20 bg-charcoal px-4 py-3 text-cream placeholder:text-cream/40 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
          placeholder="Your phone number"
        />
      </div>

      <div className="grid gap-6 sm:grid-cols-3">
        <div>
          <label htmlFor="date" className="mb-2 block text-sm font-medium text-cream">
            Date *
          </label>
          <input
            id="date"
            name="date"
            type="date"
            required
            min={new Date().toISOString().split("T")[0]}
            className="w-full rounded-sm border border-cream/20 bg-charcoal px-4 py-3 text-cream focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
          />
        </div>
        <div>
          <label htmlFor="time" className="mb-2 block text-sm font-medium text-cream">
            Time *
          </label>
          <select
            id="time"
            name="time"
            required
            className="w-full rounded-sm border border-cream/20 bg-charcoal px-4 py-3 text-cream focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
          >
            <option value="">Select time</option>
            {TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="party" className="mb-2 block text-sm font-medium text-cream">
            Party Size *
          </label>
          <select
            id="party"
            name="party"
            required
            className="w-full rounded-sm border border-cream/20 bg-charcoal px-4 py-3 text-cream focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
          >
            <option value="">Guests</option>
            {PARTY_SIZES.map((size) => (
              <option key={size} value={size}>
                {size} {size === "1" ? "guest" : "guests"}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="requirements" className="mb-2 block text-sm font-medium text-cream">
          Special Requirements
        </label>
        <textarea
          id="requirements"
          name="requirements"
          rows={4}
          className="w-full resize-none rounded-sm border border-cream/20 bg-charcoal px-4 py-3 text-cream placeholder:text-cream/40 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
          placeholder="Dietary requirements, celebrations, accessibility needs..."
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="btn-primary w-full disabled:opacity-70 sm:w-auto"
      >
        {loading ? "Submitting..." : "Submit Booking Request"}
      </button>

      <p className="text-xs text-cream/50">
        Prefer to call?{" "}
        <a
          href={`tel:${SITE.phone.replace(/\s/g, "")}`}
          className="text-gold hover:underline"
        >
          {SITE.phone}
        </a>
      </p>
    </form>
  );
}
