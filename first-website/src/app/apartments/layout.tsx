import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Apartment Design Concepts in Cairo | NOVA ESTATES",
  description:
    "Explore sample apartment and penthouse concepts in Cairo and Egypt. NOVA ESTATES is a demonstration real estate website.",
  alternates: { canonical: "/apartments" },
};

export default function ApartmentsLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
