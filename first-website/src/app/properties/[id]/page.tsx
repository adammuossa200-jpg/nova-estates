import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { apartments } from "../../apartments";
import { villas } from "../villas";
import { siteConfig } from "@/lib/site";
import styles from "../properties.module.css";

const properties = [...villas, ...apartments];

export function generateStaticParams() {
  return properties.map((property) => ({
    id: property.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const property = properties.find((item) => item.id === id);

  if (!property) {
    return { title: "Property not found" };
  }

  const isApartment = apartments.some((apartment) => apartment.id === id);
  const propertyType = isApartment ? "Apartment" : "Villa";
  const title = `${property.name} – ${propertyType} Design Concept in ${property.area}`;
  const description = `${property.description} Explore this NOVA ESTATES ${propertyType.toLowerCase()} concept in ${property.location}. Sample website content for demonstration purposes.`;
  const canonical = `/properties/${property.id}`;

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      title,
      description,
      url: canonical,
      images: [{ url: property.image, alt: `${property.name} – ${propertyType} concept` }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [property.image],
    },
  };
}

export default async function PropertyDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const property = properties.find((item) => item.id === id);

  if (!property) {
    notFound();
  }

  const isApartment = apartments.some((apartment) => apartment.id === id);
  const collectionHref = isApartment ? "/apartments" : "/properties";
  const collectionLabel = isApartment ? "Apartments" : "Villas";
  const propertyLabel = isApartment ? "apartment" : "villa";
  const breadcrumbData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteConfig.url,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: collectionLabel,
        item: new URL(collectionHref, siteConfig.url).href,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: property.name,
        item: new URL(`/properties/${property.id}`, siteConfig.url).href,
      },
    ],
  };

  return (
    <main className={styles.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbData).replace(/</g, "\\u003c"),
        }}
      />
      <section
        style={{
          minHeight: "520px",
          backgroundImage: `linear-gradient(90deg, rgba(18,24,19,.65), rgba(18,24,19,.05)), url("${property.image}")`,
          backgroundPosition: "center",
          backgroundSize: "cover",
          display: "flex",
          alignItems: "end",
          padding: "70px 9%",
          color: "white",
        }}
      >
        <div>
          <p className={styles.eyebrow}>NOVA ESTATES COLLECTION · CONCEPT</p>
          <h1
            style={{
              fontFamily: "Georgia, serif",
              fontSize: "clamp(42px, 7vw, 76px)",
              fontWeight: 400,
              margin: "0 0 15px",
            }}
          >
            {property.name}
          </h1>
          <p>{property.location}</p>
        </div>
      </section>

      <section className={styles.collection}>
        <nav aria-label="Breadcrumb" style={{ fontSize: "13px", color: "#77796f" }}>
          <Link href="/" style={{ color: "inherit", textDecoration: "none" }}>Home</Link>
          {" / "}
          <Link href={collectionHref} style={{ color: "inherit", textDecoration: "none" }}>{collectionLabel}</Link>
          {" / "}
          <span aria-current="page" style={{ color: "#8c7354" }}>{property.name}</span>
        </nav>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "60px",
            marginTop: "55px",
          }}
        >
          <div>
            <p className={styles.eyebrow}>THE RESIDENCE · CONCEPT</p>
            <h2
              style={{
                fontFamily: "Georgia, serif",
                fontSize: "42px",
                fontWeight: 400,
                marginTop: 0,
              }}
            >
              A place to call home.
            </h2>
            <p style={{ color: "#77796f", lineHeight: 2, fontSize: "14px" }}>
              {property.description}
            </p>
          </div>

          <div style={{ borderTop: "1px solid #deded5", paddingTop: "25px" }}>
            <p className={styles.eyebrow}>SAMPLE PROPERTY OVERVIEW</p>
            <h3 style={{ fontFamily: "Georgia, serif", fontSize: "30px", fontWeight: 400 }}>
              {property.price}
            </h3>
            <p>{property.beds} Bedrooms</p>
            <p>{property.baths} Bathrooms</p>
            <p>{property.size} Built-up area</p>
            <p>{property.type} {isApartment ? "residence" : "architecture"}</p>
            <p>{property.location}</p>
            <p style={{ marginTop: "18px", fontSize: "12px", color: "#77796f" }}>
              Demonstration listing. Details and pricing are sample content, not a live offer.
            </p>
          </div>
        </div>

        <div style={{ marginTop: "70px" }}>
          <Link href="/contact" className={styles.ctaButton}>
            Enquire about this {propertyLabel} concept <span className="desktop-arrow">↗</span>
          </Link>
        </div>
      </section>

      <footer className={styles.footer}>
        <Link href="/" className={styles.logo}>
          NOVA <span>ESTATES</span>
        </Link>
        <p>Thoughtfully selected. Distinctively yours.</p>
        <span>© 2026 NOVA ESTATES · CONCEPT WEBSITE</span>
      </footer>
    </main>
  );
}
