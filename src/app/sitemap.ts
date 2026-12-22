import type { MetadataRoute } from "next";

const ROUTES = [
  "",
  "/about",
  "/menu",
  "/signature-dishes",
  "/gallery",
  "/services",
  "/gift-vouchers",
  "/reservations",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://vayoradining.com";
  return ROUTES.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" || route === "/menu" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/reservations" || route === "/menu" ? 0.9 : 0.8,
  }));
}
