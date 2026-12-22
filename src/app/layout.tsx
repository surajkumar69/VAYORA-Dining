import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { MotionConfig } from "framer-motion";
import { RESTAURANT } from "@/data/restaurant";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-jakarta",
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
    "Experience ultra-premium contemporary Indian vegetarian fine dining at VAYORA DINING. Heirloom flavours, seven-course tasting rituals, private dining, bespoke catering, and VAYORA AI concierge.",
  keywords: [
    "VAYORA DINING",
    "luxury Indian restaurant",
    "vegetarian fine dining",
    "tasting menu India",
    "private dining",
    "luxury catering",
    "contemporary Indian cuisine",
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
  themeColor: "#080808",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} scroll-smooth`}
    >
      <body className="grain-surface min-h-screen bg-[#080808] text-[#f5efe4] antialiased selection:bg-[#c9a45c]/30 selection:text-[#f5efe4]">
        <a
          href="#main-content"
          className="visually-hidden fixed top-4 left-4 z-[100] rounded-sm bg-[#e6cb91] px-4 py-2 text-sm font-medium text-[#080808]"
        >
          Skip to main content
        </a>
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </body>
    </html>
  );
}
