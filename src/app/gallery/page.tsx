import type { Metadata } from "next";
import { PageHero } from "@/components/MotionPrimitives";
import { GalleryGrid } from "@/components/GalleryGrid";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Explore photography of VAYORA DINING's plated vegetarian creations, hammered brass serviceware, botanical elixirs, and private dining styling.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        breadcrumb="Gallery"
        eyebrow="Visual Archive"
        title="Moments of Craft"
        accentWord="& Candlelight"
        description="Browse our curated collection of culinary photography, ceremonial elixirs, and luxury event styling. Click any frame to inspect in full detail."
      />
      <GalleryGrid />
    </>
  );
}
