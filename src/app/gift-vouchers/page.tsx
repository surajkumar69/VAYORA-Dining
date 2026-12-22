import type { Metadata } from "next";
import { PageHero } from "@/components/MotionPrimitives";
import { GiftVoucherClient } from "@/components/GiftVoucherClient";

export const metadata: Metadata = {
  title: "Gift Vouchers",
  description:
    "Personalize a luxury VAYORA DINING gift voucher preview in USD ($50, $100, $200, $250, or Custom) and enquire directly by phone or email.",
};

export default function GiftVouchersPage() {
  return (
    <>
      <PageHero
        breadcrumb="Gift Vouchers"
        eyebrow="The Art of Giving · USD"
        title="Gift an Evening of"
        accentWord="Warmth & Gold"
        description="Share VAYORA DINING with someone special. Personalize your digital keepsake preview in USD and enquire directly with our concierge by phone or email."
      />
      <GiftVoucherClient />
    </>
  );
}
