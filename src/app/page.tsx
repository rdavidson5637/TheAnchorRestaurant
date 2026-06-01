import { Hero } from "@/components/home/Hero";
import { AnnouncementBar } from "@/components/home/AnnouncementBar";
import { AboutSnippet } from "@/components/home/AboutSnippet";
import { FeaturedDishes } from "@/components/home/FeaturedDishes";
import { OpeningHours } from "@/components/home/OpeningHours";
import { Testimonials } from "@/components/home/Testimonials";
import { PrivateDining } from "@/components/home/PrivateDining";

export default function HomePage() {
  return (
    <>
      <Hero />
      <AnnouncementBar />
      <AboutSnippet />
      <FeaturedDishes />
      <OpeningHours />
      <Testimonials />
      <PrivateDining />
    </>
  );
}
