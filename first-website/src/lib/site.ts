import type { Metadata } from "next";

/**
 * Public site settings. Change `url` to the live origin before launch so
 * canonical links, Open Graph URLs, sitemap.xml, and robots.txt stay correct.
 */
export const siteConfig = {
  name: "First Website",
  description:
    "A fast multi-page website built with Next.js, TypeScript, and Tailwind CSS.",
  url: "http://localhost:3000",
  email: "hello@example.com",
  nav: [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ],
} as const;

export const publicRoutes = ["/", "/about", "/contact"] as const;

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
      title: pageTitle,
      description,
    },
  };
}
