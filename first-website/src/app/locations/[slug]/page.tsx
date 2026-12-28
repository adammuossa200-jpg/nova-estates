import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { apartments } from "../../apartments";
import { villas } from "../../properties/villas";
import { siteConfig } from "@/lib/site";
import { locations } from "../locations";
import styles from "../../properties/properties.module.css";

const allProperties = [...villas, ...apartments];

export function generateStaticParams() {
  return locations.map((location) => ({ slug: location.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const location = locations.find((item) => item.slug === slug);

  if (!location) {
    return { title: "Area not found" };
  }

  const canonical = `/locations/${location.slug}`;

  return {
    title: `${location.title} | NOVA ESTATES`,
    description: location.description,
    alternates: { canonical },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      title: location.title,
      description: location.description,
      url: canonical,
    },
    twitter: {
      card: "summary_large_image",
      title: location.title,
      description: location.description,
    },
  };
}

export default async function LocationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const location = locations.find((item) => item.slug === slug);

  if (!location) {
    notFound();
  }

  const areaProperties = allProperties.filter(
    (property) => property.area === location.name
  );

  const villaCount = areaProperties.filter((property) =>
    villas.some((villa) => villa.id === property.id)
  ).length;
  const apartmentCount = areaProperties.length - villaCount;
  const heroImage = areaProperties[0]?.image;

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
        name: "Locations",
        item: new URL("/locations", siteConfig.url).href,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: location.name,
        item: new URL(`/locations/${location.slug}`, siteConfig.url).href,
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
        className={styles.hero}
        style={
          heroImage
            ? {
                backgroundImage: `linear-gradient(90deg, rgba(18, 24, 19, 0.76), rgba(18, 24, 19, 0.12)), url("${heroImage}")`,
              }
            : undefined
        }
      >
        <div className={styles.heroContent}>
          <p className={styles.eyebrow}>NOVA ESTATES · AREA GUIDE</p>
          <h1>{location.name}<br />Residence concepts.</h1>
          <p className={styles.heroText}>{location.intro}</p>
          <a href="#collection" className={styles.heroButton}>
            Explore sample concepts <span className="desktop-arrow">↗</span>
          </a>
        </div>
        <div className={styles.heroBottom}>
          <span>{location.shortLabel} · EGYPT</span>
          <span>{areaProperties.length.toString().padStart(2, "0")} SAMPLE CONCEPTS</span>
        </div>
      </section>

      <section className={styles.collection} id="collection">
        <nav aria-label="Breadcrumb" style={{ fontSize: "13px", color: "#77796f" }}>
          <Link href="/" style={{ color: "inherit", textDecoration: "none" }}>Home</Link>
          {" / "}
          <Link href="/locations" style={{ color: "inherit", textDecoration: "none" }}>Locations</Link>
          {" / "}
          <span aria-current="page" style={{ color: "#8c7354" }}>{location.name}</span>
        </nav>

        <div className={styles.sectionHeading} style={{ marginTop: "48px" }}>
          <div>
            <p className={styles.eyebrow}>EXPLORE THE COLLECTION</p>
            <h2>Homes in {location.name}</h2>
          </div>
          <p className={styles.collectionIntro}>
            {location.detail}
          </p>
        </div>

        <section
          aria-labelledby="area-overview"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
            gap: "36px",
            margin: "42px 0 48px",
            padding: "34px 0",
            borderTop: "1px solid #deded5",
            borderBottom: "1px solid #deded5",
          }}
        >
          <div>
            <p className={styles.eyebrow}>AREA OVERVIEW</p>
            <h2 id="area-overview" style={{ fontSize: "clamp(24px, 3vw, 34px)", margin: "0 0 16px" }}>
              Getting to know {location.name}
            </h2>
            <p style={{ color: "#77796f", fontSize: "14px", lineHeight: 1.9 }}>
              {location.overview}
            </p>
          </div>
          <div>
            <p className={styles.eyebrow}>WHAT TO COMPARE</p>
            <h2 style={{ fontSize: "22px", margin: "0 0 16px" }}>
              Before you choose a home
            </h2>
            <ul style={{ paddingLeft: "19px", margin: 0, color: "#77796f", fontSize: "13px", lineHeight: 2 }}>
              {location.considerations.map((item) => (
                <li key={item} style={{ paddingLeft: "5px", marginBottom: "8px" }}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "30px",
            borderTop: "1px solid #deded5",
            borderBottom: "1px solid #deded5",
            padding: "22px 0",
            marginBottom: "35px",
            color: "#77796f",
            fontSize: "11px",
            letterSpacing: "1px",
          }}
        >
          <span>{areaProperties.length} SAMPLE CONCEPTS</span>
          <span>{villaCount} VILLA CONCEPTS</span>
          <span>{apartmentCount} APARTMENT CONCEPTS</span>
        </div>

        {areaProperties.length > 0 ? (
          <div className={styles.grid}>
            {areaProperties.map((property, index) => {
              const isApartment = apartments.some(
                (apartment) => apartment.id === property.id
              );

              return (
                <article className={styles.card} key={property.id}>
                  <Link
                    href={`/properties/${property.id}`}
                    className={styles.imageLink}
                  >
                    <div
                      className={styles.cardImage}
                      style={{ backgroundImage: `url("${property.image}")` }}
                    >
                      <span className={styles.cardNumber}>0{index + 1}</span>
                      <span className={`${styles.imageArrow} desktop-arrow`}>↗</span>
                    </div>
                  </Link>

                  <div className={styles.cardInfo}>
                    <div className={styles.cardTop}>
                      <div>
                        <p className={styles.cardLocation}>{property.location} · CONCEPT</p>
                        <h3>{property.name}</h3>
                      </div>
                      <span className={styles.cardType}>
                        {isApartment ? "Apartment" : "Villa"}
                      </span>
                    </div>
                    <p style={{ color: "#77796f", fontSize: "13px", lineHeight: 1.8 }}>
                      {property.description}
                    </p>
                    <div className={styles.cardFeatures}>
                      <span>{property.beds} Bedrooms</span>
                      <span>{property.baths} Bathrooms</span>
                      <span>{property.size}</span>
                    </div>
                    <div className={styles.cardBottom}>
                      <div>
                        <p className={styles.priceLabel}>SAMPLE PRICE</p>
                        <p className={styles.price}>{property.price}</p>
                      </div>
                      <Link
                        href={`/properties/${property.id}`}
                        className={styles.viewLink}
                      >
                        View concept <span className="desktop-arrow">↗</span>
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <p>No sample concepts are currently listed for this area.</p>
        )}

        <p style={{ color: "#77796f", fontSize: "12px", lineHeight: 1.8, marginTop: "35px" }}>
          NOVA ESTATES is a demonstration website. All property names, images,
          prices and specifications shown here are sample content and are not
          verified live listings or offers for sale.
        </p>

        <div style={{ marginTop: "35px" }}>
          <Link href="/locations" className={styles.viewLink}>
            ← Explore all locations
          </Link>
        </div>
      </section>

      <section className={styles.cta}>
        <p className={styles.eyebrow}>DISCOVER MORE</p>
        <h2>Explore another<br />area guide.</h2>
        <Link href="/locations" className={styles.ctaButton}>
          View all locations <span className="desktop-arrow">↗</span>
        </Link>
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
