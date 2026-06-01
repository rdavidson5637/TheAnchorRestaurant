export const SITE = {
  name: "The Anchor",
  tagline: "Fresh From The Sea. Straight To Your Table.",
  phone: "028 9000 0002",
  email: "hello@theanchorcarrickfergus.co.uk",
  address: "14 Harbour Walk, Carrickfergus BT38 8BJ",
  location: "Carrickfergus, Northern Ireland",
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "About" },
  { href: "/reservations", label: "Reservations" },
  { href: "/contact", label: "Contact" },
] as const;

export const OPENING_HOURS = [
  { days: "Mon – Thu", hours: "12pm – 9pm" },
  { days: "Fri – Sat", hours: "12pm – 10pm" },
  { days: "Sun", hours: "1pm – 8pm" },
] as const;

export const FOOTER_HOURS = [
  "Mon – Thu: 12pm – 9pm",
  "Fri – Sat: 12pm – 10pm",
  "Sun: 1pm – 8pm",
  "Kitchen closes 30 mins before closing",
] as const;

export const TIME_SLOTS = [
  "12:00", "12:30", "13:00", "13:30", "14:00", "14:30",
  "15:00", "15:30", "16:00", "16:30", "17:00", "17:30",
  "18:00", "18:30", "19:00", "19:30", "20:00", "20:30", "21:00",
] as const;

export const PARTY_SIZES = Array.from({ length: 12 }, (_, i) => String(i + 1)).concat(["12+"]) as readonly string[];
