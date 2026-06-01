import Link from "next/link";

interface LogoProps {
  className?: string;
  light?: boolean;
}

export function Logo({ className = "", light = true }: LogoProps) {
  return (
    <Link href="/" className={`group inline-block ${className}`}>
      <span
        className={`font-serif text-2xl font-semibold tracking-wide transition-colors md:text-3xl ${
          light ? "text-white group-hover:text-gold" : "text-charcoal group-hover:text-gold"
        }`}
      >
        The Anchor
      </span>
      <span
        className={`mt-0.5 block text-[10px] uppercase tracking-[0.35em] ${
          light ? "text-cream/60" : "text-charcoal/60"
        }`}
      >
        Carrickfergus
      </span>
    </Link>
  );
}
