import Link from "next/link";
import { SITE } from "@/lib/constants";

export function AnnouncementBar() {
  return (
    <div className="border-y border-gold/20 bg-charcoal-light py-4 text-center">
      <p className="text-sm text-cream md:text-base">
        Now taking bookings for summer 2025 — call{" "}
        <a
          href={`tel:${SITE.phone.replace(/\s/g, "")}`}
          className="font-semibold text-gold transition-colors hover:text-gold-light"
        >
          {SITE.phone}
        </a>{" "}
        or{" "}
        <Link href="/reservations" className="font-semibold text-gold underline-offset-4 hover:underline">
          enquire below
        </Link>
      </p>
    </div>
  );
}
