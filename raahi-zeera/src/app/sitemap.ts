import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://raahizeera.com";
  const lastModified = new Date();

  const staticRoutes = [
    "",
    "/about",
    "/products",
    "/gallery",
    "/distributors",
    "/retailers",
    "/careers",
    "/blog",
    "/contact",
    "/faq",
    "/privacy-policy",
    "/terms",
    "/shipping-policy",
    "/refund-policy",
  ];

  return staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified,
    changeFrequency: route === "" ? "daily" : "weekly",
    priority: route === "" ? 1 : route.startsWith("/blog") ? 0.8 : 0.7,
  }));
}
