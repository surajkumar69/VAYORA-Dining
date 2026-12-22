import type { Metadata } from "next";
import { PageHero } from "@/components/MotionPrimitives";
import { ServicesClient } from "@/components/ServicesClient";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Seven-course tasting rituals, weekday executive lunches, private dining salons, and bespoke luxury catering services by VAYORA DINING.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        breadcrumb="Our Services"
        eyebrow="Hospitality & Events"
        title="Dining, Private Salons"
        accentWord="& Catering"
        description="From quiet dinners for two to tailored celebrations for hundreds, every VAYORA service carries the same restraint, warmth, and culinary precision."
      />
      <ServicesClient />
    </>
  );
}
