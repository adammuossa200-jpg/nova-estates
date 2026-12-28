
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { villas } from "./villas";
import styles from "./properties.module.css";

export default function PropertiesPage() {
  const [location, setLocation] = useState("All Locations");
  const [type, setType] = useState("All Styles");

  const filteredVillas = useMemo(() => {
    return villas.filter((villa) => {
      const matchesLocation =
        location === "All Locations" || villa.area === location;

      const matchesType =
        type === "All Styles" || villa.type === type;

      return matchesLocation && matchesType;
    });
  }, [location, type]);

  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <p className={styles.eyebrow}>THE NOVA COLLECTION</p>
          <h1>Exceptional homes.<br />Extraordinary living.</h1>
          <p className={styles.heroText}>
            Discover a collection of thoughtfully selected villas
            across Egypt&apos;s most desirable destinations.
          </p>
          <a href="#collection" className={styles.heroButton}>
            Explore the collection <span className="desktop-arrow">↗</span>
          </a>
        </div>
        <div className={styles.heroBottom}>
          <span>PRIVATE RESIDENCES · EGYPT</span>
          <span>01 — 06</span>
        </div>
      </section>

      <section className={styles.collection} id="collection">
        <div className={styles.sectionHeading}>
          <div>
            <p className={styles.eyebrow}>FIND YOUR PLACE</p>
            <h2>Our villas</h2>
          </div>
          <p className={styles.collectionIntro}>
            A considered selection of distinctive homes,
            each with its own character.
          </p>
        </div>

        <div className={styles.filters}>
          <div className={styles.filterGroup}>
            <label htmlFor="location">LOCATION</label>
            <select
              id="location"
              value={location}
              onChange={(event) => setLocation(event.target.value)}
            >
              <option>All Locations</option>
              <option>New Cairo</option>
              <option>North Coast</option>
              <option>Sheikh Zayed</option>
            </select>
          </div>

          <div className={styles.filterGroup}>
            <label htmlFor="type">ARCHITECTURAL STYLE</label>
            <select
              id="type"
              value={type}
              onChange={(event) => setType(event.target.value)}
            >
              <option>All Styles</option>
              <option>Modern</option>
              <option>Contemporary</option>
              <option>Mediterranean</option>
            </select>
          </div>

          <button
            className={styles.resetButton}
            onClick={() => {
              setLocation("All Locations");
              setType("All Styles");
            }}
          >
            Reset filters ↺
          </button>
        </div>

        <div className={styles.resultsLine}>
          <span>SELECTED RESIDENCES</span>
          <span>
            {filteredVillas.length.toString().padStart(2, "0")} PROPERTIES
          </span>
        </div>

        {filteredVillas.length > 0 ? (
          <div className={styles.grid}>
            {filteredVillas.map((villa, index) => (
              <article className={styles.card} key={villa.id}>
                <Link
                  href={`/properties/${villa.id}`}
                  className={styles.imageLink}
                >
                  <div
                    className={styles.cardImage}
                    style={{ backgroundImage: `url("${villa.image}")` }}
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
                      <p className={styles.cardLocation}>{villa.location}</p>
                      <h3>{villa.name}</h3>
                    </div>
                    <span className={styles.cardType}>{villa.type}</span>
                  </div>

                  <div className={styles.cardFeatures}>
                    <span>{villa.beds} Bedrooms</span>
                    <span>{villa.baths} Bathrooms</span>
                    <span>{villa.size}</span>
                  </div>

                  <div className={styles.cardBottom}>
                    <div>
                      <p className={styles.priceLabel}>ASKING PRICE</p>
                      <p className={styles.price}>{villa.price}</p>
                    </div>
                    <Link
                      href={`/properties/${villa.id}`}
                      className={styles.viewLink}
                    >
                      View property <span className="desktop-arrow">↗</span>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className={styles.empty}>
            <h3>No villas found</h3>
            <p>Try changing your filters to see more properties.</p>
          </div>
        )}
      </section>

      <section className={styles.cta}>
        <p className={styles.eyebrow}>YOUR NEXT CHAPTER</p>
        <h2>Find a home that<br />feels like yours.</h2>
        <Link href="/contact" className={styles.ctaButton}>
          Start a conversation <span className="desktop-arrow">↗</span>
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
