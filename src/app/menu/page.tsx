import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/MotionPrimitives";
import { MenuCatalog } from "@/components/MenuCatalog";

export const metadata: Metadata = {
  title: "Our Menu",
  description:
    "Explore the complete categorized vegetarian Indian fine-dining menu at VAYORA DINING, with verified INR prices, ingredients, allergens, and Jain/vegan options.",
};

export default function MenuPage() {
  return (
    <>
      <PageHero
        breadcrumb="Our Menu"
        eyebrow="À La Carte Collection"
        title="Seasonal Flavours,"
        accentWord="Thoughtfully Composed"
        description="Browse our 100% vegetarian courses below. Filter by dietary preference or click any dish to inspect verified ingredients, allergens, and zero-proof pairings."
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
