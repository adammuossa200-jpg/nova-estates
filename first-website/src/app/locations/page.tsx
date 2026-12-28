import type { Metadata } from "next";
import Link from "next/link";
import { apartments } from "../apartments";
import { villas } from "../properties/villas";
import { locations } from "./locations";
import styles from "../properties/properties.module.css";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Explore Areas in Egypt | NOVA ESTATES",
  description:
    "Browse the areas represented in the NOVA ESTATES sample collection, including New Cairo, Sheikh Zayed, Maadi and Egypt's North Coast.",
  alternates: { canonical: "/locations" },
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    title: "Explore Areas in Egypt | NOVA ESTATES",
    description:
      "Explore sample villa and apartment design concepts by area across Egypt.",
    url: "/locations",
  },
};

const allProperties = [...villas, ...apartments];

export default function LocationsPage() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <p className={styles.eyebrow}>EXPLORE BY AREA</p>
          <h1>Find your place.<br />Explore each area.</h1>
          <p className={styles.heroText}>
            Browse the locations represented in the NOVA ESTATES sample
            collection and discover the villa and apartment concepts featured
            in each area.
          </p>
          <a href="#areas" className={styles.heroButton}>
            Explore locations <span className="desktop-arrow">↗</span>
          </a>
        </div>
        <div className={styles.heroBottom}>
          <span>AREA GUIDES · EGYPT</span>
          <span>04 LOCATIONS</span>
        </div>
      </section>

      <section className={styles.collection} id="areas">
        <div className={styles.sectionHeading}>
          <div>
            <p className={styles.eyebrow}>THE NOVA AREA GUIDE</p>
            <h2>Explore locations</h2>
          </div>
          <p className={styles.collectionIntro}>
            Each guide brings together the sample designs currently tagged to
            that area. Property details are illustrative demonstration content.
          </p>
        </div>

        <div className={styles.grid}>
          {locations.map((location, index) => {
            const areaProperties = allProperties.filter(
              (property) => property.area === location.name
            );
            const preview = areaProperties[0];

            return (
              <article className={styles.card} key={location.slug}>
                <Link
                  href={`/locations/${location.slug}`}
                  className={styles.imageLink}
                  aria-label={`Explore ${location.name}`}
                >
                  <div
                    className={styles.cardImage}
                    style={{
                      backgroundImage: preview
                        ? `url("${preview.image}")`
                        : undefined,
                    }}
                  >
                    <span className={styles.cardNumber}>
                      0{index + 1}
                    </span>
                    <span className={`${styles.imageArrow} desktop-arrow`}>↗</span>
                  </div>
                </Link>

                <div className={styles.cardInfo}>
                  <div className={styles.cardTop}>
                    <div>
                      <p className={styles.cardLocation}>EGYPT · AREA GUIDE</p>
                      <h3>{location.name}</h3>
                    </div>
                    <span className={styles.cardType}>{location.focus}</span>
                  </div>
                  <p style={{ color: "#77796f", fontSize: "13px", lineHeight: 1.8 }}>
                    {location.intro}
                  </p>
                  <div className={styles.cardBottom}>
                    <span style={{ color: "#77796f", fontSize: "11px" }}>
                      {areaProperties.length} sample {areaProperties.length === 1 ? "concept" : "concepts"}
                    </span>
                    <Link
                      href={`/locations/${location.slug}`}
                      className={styles.viewLink}
                    >
                      Explore area <span className="desktop-arrow">↗</span>
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className={styles.cta}>
        <p className={styles.eyebrow}>THE NOVA COLLECTION</p>
        <h2>Explore every<br />residence concept.</h2>
        <Link href="/properties" className={styles.ctaButton}>
          View all villas <span className="desktop-arrow">↗</span>
        </Link>
        <Link
          href="/apartments"
          className={styles.ctaButton}
          style={{ marginLeft: "12px" }}
        >
          View apartments <span className="desktop-arrow">↗</span>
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
