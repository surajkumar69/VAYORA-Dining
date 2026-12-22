import type { Metadata } from "next";
import { PageHero } from "@/components/MotionPrimitives";
import { ReservationForm } from "@/components/ReservationForm";

export const metadata: Metadata = {
  title: "Reservations",
  description:
    "Reserve your table online at VAYORA DINING. Select your preferred date, seating time, guest count, salon preference, and dietary notes.",
};

export default function ReservationsPage() {
  return (
    <>
      <PageHero
        breadcrumb="Reservations"
        eyebrow="Table Booking"
        title="Reserve Your"
        accentWord="Evening"
        description="Request a table in our main dining room, a candlelit alcove, or our chef's tasting counter. Receive an instant confirmation reference."
      />
      <ReservationForm />
    </>
  );
}
