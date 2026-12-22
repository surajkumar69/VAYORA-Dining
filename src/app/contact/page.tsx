import type { Metadata } from "next";
import { PageHero } from "@/components/MotionPrimitives";
import { ContactClient } from "@/components/ContactClient";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Find VAYORA DINING's address, phone number, email, opening hours, directions map, FAQs, and direct concierge message form.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        breadcrumb="Contact Us"
        eyebrow="Visit & Connect"
        title="We Would Love"
        accentWord="to Hear from You"
        description="Reach our hospitality desk for bespoke table requests, dietary consultations, private event tours, or press inquiries."
      />
      <ContactClient />
    </>
  );
}
