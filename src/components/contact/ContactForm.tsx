"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    setLoading(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="rounded-sm border border-gold/30 bg-charcoal-light p-10 text-center"
      >
        <h3 className="font-serif text-2xl text-white">Message Sent</h3>
        <p className="mt-3 text-cream/85">
          Thank you for getting in touch. We&apos;ll respond within 24 hours.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 text-sm text-gold hover:underline"
        >
          Send another message
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="contact-name" className="mb-2 block text-sm font-medium text-cream">
          Name *
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          required
          className="w-full rounded-sm border border-cream/20 bg-charcoal-light px-4 py-3 text-cream placeholder:text-cream/40 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
          placeholder="Your name"
        />
      </div>
      <div>
        <label htmlFor="contact-email" className="mb-2 block text-sm font-medium text-cream">
          Email *
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          required
          className="w-full rounded-sm border border-cream/20 bg-charcoal-light px-4 py-3 text-cream placeholder:text-cream/40 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
          placeholder="you@example.com"
        />
      </div>
      <div>
        <label htmlFor="message" className="mb-2 block text-sm font-medium text-cream">
          Message *
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          required
          className="w-full resize-none rounded-sm border border-cream/20 bg-charcoal-light px-4 py-3 text-cream placeholder:text-cream/40 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
          placeholder="How can we help?"
        />
      </div>
      <button type="submit" disabled={loading} className="btn-primary disabled:opacity-70">
        {loading ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}
