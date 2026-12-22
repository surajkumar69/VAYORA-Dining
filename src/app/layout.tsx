import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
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
    "Experience light, serene luxury contemporary Indian vegetarian fine dining at VAYORA DINING. Explore our story, à la carte menu, signature dishes, gallery, private events, catering, and reservations.",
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
  themeColor: "#faf6ef",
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
      className={`${cormorant.variable} ${jakarta.variable} scroll-smooth`}
    >
      <body className="paper-grain min-h-screen bg-[#faf6ef] text-[#231d17] antialiased selection:bg-[#d4b572]/35 selection:text-[#231d17]">
        <a
          href="#main-content"
          className="visually-hidden fixed top-4 left-4 z-[100] rounded-sm bg-[#231d17] px-4 py-2 text-sm font-medium text-[#faf6ef]"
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
