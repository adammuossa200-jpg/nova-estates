
import type { Metadata } from "next";
import "./globals.css";
import NovaNavbar from "@/components/layout/nova-navbar";

export const metadata: Metadata = {
  title: "Nova Estates | Exceptional Properties",
  description:
    "Discover exceptional villas and apartments with Nova Estates. Explore thoughtfully selected properties in Cairo, Egypt.",
  keywords: [
    "Nova Estates",
    "luxury real estate Cairo",
    "properties in New Cairo",
    "luxury villas Egypt",
  ],
  verification: {
    google: "hM3qa2JZ0wdLFez2orFBv_1VbbdMvd5xvwQ_aa9MPPs",
  },
  openGraph: {
    title: "Nova Estates | Exceptional Properties",
    description:
      "Discover exceptional properties in Cairo, Egypt.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <NovaNavbar />
        {children}
      </body>
    </html>
  );
}
