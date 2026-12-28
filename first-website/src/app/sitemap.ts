import type { MetadataRoute } from "next";
import { publicRoutes, siteConfig } from "@/lib/site";
import { apartments } from "./apartments";
import { villas } from "./properties/villas";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = publicRoutes.map((path) => ({
    url: new URL(path, siteConfig.url).href,
    changeFrequency: path === "/" ? ("weekly" as const) : ("monthly" as const),
    priority: path === "/" ? 1 : 0.7,
  }));

  const propertyPages = [...villas, ...apartments].map((property) => ({
    url: new URL(`/properties/${property.id}`, siteConfig.url).href,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticPages, ...propertyPages];
}
