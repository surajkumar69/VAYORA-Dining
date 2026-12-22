import type { Metadata } from "next";
import { PageHero } from "@/components/MotionPrimitives";
import { GiftVoucherClient } from "@/components/GiftVoucherClient";

export const metadata: Metadata = {
  title: "Gift Vouchers",
  description:
    "Personalize a luxury VAYORA DINING gift voucher preview with Champagne Gold styling and enquire directly with our concierge via WhatsApp.",
};

export default function GiftVouchersPage() {
  return (
    <>
      <PageHero
        breadcrumb="Gift Vouchers"
        eyebrow="The Art of Giving"
        title="Gift an Evening of"
        accentWord="Warmth & Gold"
        description="Share VAYORA DINING with someone special. Personalize your digital keepsake preview and send your enquiry straight to our concierge desk via WhatsApp."
      />
      <GiftVoucherClient />
    </>
  );
}
