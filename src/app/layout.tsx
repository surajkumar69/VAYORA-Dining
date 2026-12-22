import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import { MotionConfig } from "framer-motion";
import { RESTAURANT } from "@/data/restaurant";
import { SiteShell } from "@/components/SiteShell";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://vayoradining.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${RESTAURANT.brandName} — ${RESTAURANT.tagline}`,
    template: `%s | ${RESTAURANT.brandName}`,
  },
  description:
    "Contemporary Indian Fine Dining at VAYORA DINING, Perth — serving Vegetarian and Non-Vegetarian cuisine, signature dishes, private dining, gift vouchers in USD, and reservations.",
  keywords: [
    "VAYORA DINING",
    "Perth fine dining",
    "luxury Indian restaurant",
    "contemporary Indian fine dining",
    "vegetarian and non-vegetarian Indian restaurant",
    "private dining",
    "gift vouchers",
  ],
  openGraph: {
    type: "website",
    siteName: RESTAURANT.brandName,
    title: `${RESTAURANT.brandName} — ${RESTAURANT.tagline}`,
    description: RESTAURANT.heroSubheadline,
    images: [
      {
        url: "/images/dish-paneer-roulade.jpg",
        width: 1200,
        height: 900,
        alt: `${RESTAURANT.brandName} — Signature plated dish`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${RESTAURANT.brandName} — ${RESTAURANT.tagline}`,
    description: RESTAURANT.heroSubheadline,
    images: ["/images/dish-paneer-roulade.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#171411",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${dmSans.variable} scroll-smooth`}
    >
      <body className="paper-grain min-h-screen bg-[#f7f2e9] text-[#1f1a15] antialiased selection:bg-[#c9a96e]/35 selection:text-[#171411]">
        <a
          href="#main-content"
          className="visually-hidden fixed top-4 left-4 z-[100] rounded-sm bg-[#171411] px-4 py-2 text-sm font-medium text-[#f7f2e9]"
        >
          Skip to main content
        </a>
        <MotionConfig reducedMotion="user">
          <SiteShell>{children}</SiteShell>
        </MotionConfig>
      </body>
    </html>
  );
}
