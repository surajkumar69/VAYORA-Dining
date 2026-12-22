import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/MotionPrimitives";
import { MenuCatalog } from "@/components/MenuCatalog";

export const metadata: Metadata = {
  title: "Our Menu",
  description:
    "Explore VAYORA DINING's categorized Vegetarian and Non-Vegetarian Contemporary Indian Fine Dining menu priced in USD.",
};

export default function MenuPage() {
  return (
    <>
      <PageHero
        breadcrumb="Our Menu"
        eyebrow="À La Carte Collection"
        title="Vegetarian &amp; Non-Vegetarian"
        accentWord="Classics"
        description="Browse our dedicated Vegetarian and Non-Vegetarian categories with standard food indicators, descriptions, allergens, and USD pricing."
      />
      <Suspense
        fallback={
          <div className="bg-[#faf6ef] py-24 text-center font-display text-2xl text-[#7c7368]">
            Preparing menu courses...
          </div>
        }
      >
        <MenuCatalog />
      </Suspense>
    </>
  );
}
