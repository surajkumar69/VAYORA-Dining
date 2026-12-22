"use client";

import { useState } from "react";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { StorySection } from "./StorySection";
import { MenuSection } from "./MenuSection";
import { GallerySection } from "./GallerySection";
import { ExperienceSection } from "./ExperienceSection";
import { ReservationSection } from "./ReservationSection";
import { EventsCateringSection } from "./EventsCateringSection";
import { TestimonialsFaqSection } from "./TestimonialsFaqSection";
import { ContactLocationSection } from "./ContactLocationSection";
import { Footer } from "./Footer";
import { VayoraAIChat } from "./VayoraAIChat";

export function VayoraExperience() {
  const [conciergeOpen, setConciergeOpen] = useState(false);

  return (
    <>
      <Navbar onOpenConcierge={() => setConciergeOpen(true)} />

      <main id="main-content" className="relative">
        <HeroSection />
        <StorySection />
        <MenuSection />
        <GallerySection />
        <ExperienceSection />
        <ReservationSection />
        <EventsCateringSection />
        <TestimonialsFaqSection />
        <ContactLocationSection />
      </main>

      <Footer />

      <VayoraAIChat open={conciergeOpen} onOpenChange={setConciergeOpen} />
    </>
  );
}
