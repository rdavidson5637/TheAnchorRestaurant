import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { MenuGrid } from "@/components/menu/MenuGrid";

export const metadata: Metadata = {
  title: "Our Menu",
  description:
    "Locally sourced, freshly prepared menu. Starters, mains, desserts and drinks at The Anchor, Carrickfergus.",
};

export default function MenuPage() {
  return (
    <>
      <PageHero
        title="Our Menu"
        subtitle="Locally sourced, freshly prepared, changed with the seasons"
      />
      <MenuGrid />
    </>
  );
}
