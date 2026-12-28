import type { Metadata } from "next";
import "./globals.css";
import NovaNavbar from "@/components/layout/nova-navbar";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "NOVA ESTATES | Real Estate Website Concept",
    template: "%s | NOVA ESTATES",
  },
  applicationName: "NOVA ESTATES",
  description: siteConfig.description,
  keywords: [
    "NOVA ESTATES",
    "real estate website concept",
    "villa design Egypt",
    "apartment design Cairo",
    "New Cairo architecture",
  ],
  alternates: {
    canonical: "/",
  },
  verification: {
    google: "hM3qa2JZ0wdLFez2orFBv_1VbbdMvd5xvwQ_aa9MPPs",
  },
  openGraph: {
    title: "NOVA ESTATES | Real Estate Website Concept",
    siteName: "NOVA ESTATES",
    description: siteConfig.description,
    type: "website",
    url: siteConfig.url,
    locale: "en_EG",
  },
  twitter: {
    card: "summary_large_image",
    title: "NOVA ESTATES | Real Estate Website Concept",
    description: siteConfig.description,
  },
};

const websiteStructuredData = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "NOVA ESTATES",
  alternateName: "Nova Estates",
  url: siteConfig.url,
  inLanguage: "en",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteStructuredData).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body>
        <NovaNavbar />
        {children}
      </body>
    </html>
  );
}
