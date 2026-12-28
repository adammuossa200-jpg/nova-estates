import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About NOVA ESTATES | Our Design Philosophy",
  description:
    "Learn about the NOVA ESTATES website concept and its focus on architecture, thoughtful spaces and contemporary living in Egypt.",
  alternates: { canonical: "/about" },
};

export default function AboutLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
