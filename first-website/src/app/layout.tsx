
import type { Metadata } from "next";
import "./globals.css";
import NovaNavbar from "@/components/layout/nova-navbar";

export const metadata: Metadata = {
  title: "NOVA ESTATES | Exceptional Properties",
  applicationName: "NOVA ESTATES",
  description:
    "Discover exceptional villas and apartments with Nova Estates. Explore thoughtfully selected properties in Cairo, Egypt.",
  keywords: [
    "NOVA ESTATES",
    "luxury real estate Cairo",
    "properties in New Cairo",
    "luxury villas Egypt",
  ],
  verification: {
    google: "hM3qa2JZ0wdLFez2orFBv_1VbbdMvd5xvwQ_aa9MPPs",
  },
  openGraph: {
    title: "NOVA ESTATES | Exceptional Properties",
    siteName: "NOVA ESTATES",
    description:
      "Discover exceptional properties in Cairo, Egypt.",
    type: "website",
    url: "https://nova-estates-one.vercel.app/",
  },
};

const websiteStructuredData = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "NOVA ESTATES",
  alternateName: "Nova Estates",
  url: "https://nova-estates-one.vercel.app/",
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
            __html: JSON.stringify(websiteStructuredData),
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
