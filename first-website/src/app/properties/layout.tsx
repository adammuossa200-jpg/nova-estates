import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Villa Design Concepts in Egypt | NOVA ESTATES",
  description:
    "Explore sample villa concepts inspired by New Cairo, Sheikh Zayed and Egypt's North Coast. NOVA ESTATES is a demonstration real estate website.",
  alternates: { canonical: "/properties" },
};

export default function PropertiesLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
