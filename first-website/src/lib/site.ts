import type { Metadata } from "next";

export const siteConfig = {
  name: "NOVA ESTATES",
  description:
    "A luxury real estate website concept showcasing villa and apartment design ideas in Cairo and across Egypt.",
  url: "https://nova-estates-one.vercel.app",
  nav: [
    { href: "/", label: "Home" },
    { href: "/properties", label: "Villas" },
    { href: "/apartments", label: "Apartments" },
    { href: "/locations", label: "Locations" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ],
} as const;

export const publicRoutes = [
  "/",
  "/properties",
  "/apartments",
  "/locations",
  "/about",
  "/contact",
] as const;

type PageMetadataInput = {
  title: string;
  description: string;
  path: (typeof publicRoutes)[number];
};

export function createPageMetadata({
  title,
  description,
  path,
}: PageMetadataInput): Metadata {
  const pageTitle = path === "/" ? siteConfig.name : `${title} | ${siteConfig.name}`;

  return {
    title: path === "/" ? { absolute: siteConfig.name } : title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: siteConfig.name,
      title: pageTitle,
      description,
      url: path,
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description,
    },
  };
}
