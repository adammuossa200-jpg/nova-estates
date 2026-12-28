import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact NOVA ESTATES | Website Concept",
  description:
    "Explore the NOVA ESTATES demonstration contact page. This is a concept website and the sample enquiry form does not send messages.",
  alternates: { canonical: "/contact" },
};

export default function ContactLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
