"use client";

import { useState } from "react";
import Link from "next/link";
import { villas } from "./properties/villas";
import { apartments } from "./apartments";

const properties = [
  ...villas.slice(0, 3).map((property) => ({ ...property, category: "Villa" })),
  ...apartments.slice(0, 3).map((property) => ({ ...property, category: "Apartment" })),
];

export default function Home() {
  const [filter, setFilter] = useState("All");

  const filteredProperties =
    filter === "All"
      ? properties
      : properties.filter((property) => property.category === filter);

  return (
    <main>
      <section className="hero">
        <div className="hero-image" />
        <div className="hero-overlay" />

        <div className="hero-content">
          <p className="eyebrow light">
            ARCHITECTURE · SPACE · LIVING
          </p>

          <h1>
            Beyond
            <br />
            the ordinary<span>.</span>
          </h1>

          <p className="hero-description">
            A considered collection of villa and apartment design concepts
            inspired by contemporary living across Egypt.
          </p>

          <a href="#collection" className="light-button">
            EXPLORE COLLECTION <span className="desktop-arrow">↗</span>
          </a>
        </div>

        <div className="hero-bottom">
          <span>01 — {properties.length.toString().padStart(2, "0")} / SELECTED CONCEPTS</span>
          <span>CAIRO, EGYPT</span>
        </div>
      </section>

      <section className="intro section-padding">
        <p className="eyebrow">A NEW PERSPECTIVE</p>

        <div className="intro-content">
          <h2>
            Spaces that inspire.
            <br />
            Places that <em>belong.</em>
          </h2>

          <div className="intro-text">
            <p>
              NOVA ESTATES is a fictional luxury real estate website concept.
              Explore sample villa and apartment designs in New Cairo,
              Sheikh Zayed, Maadi and Egypt&apos;s North Coast.
            </p>
            <Link href="/about" className="text-link">
              DISCOVER OUR STORY <span className="desktop-arrow">↗</span>
            </Link>
          </div>
        </div>
      </section>

      <section id="collection" className="collection section-padding">
        <div className="section-heading">
          <div>
            <p className="eyebrow">THE NOVA COLLECTION</p>
            <h2>Exceptional <em>spaces.</em></h2>
          </div>

          <span className="property-count">
            {properties.length.toString().padStart(2, "0")} FEATURED CONCEPTS
          </span>
        </div>

        <div className="filters">
          {["All", "Villa", "Apartment"].map((item) => (
            <button
              key={item}
              onClick={() => setFilter(item)}
              className={filter === item ? "filter active" : "filter"}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="property-grid">
          {filteredProperties.map((property) => (
            <article className="property-card" key={property.id}>
              <Link
                href={`/properties/${property.id}`}
                className="property-card-link"
                style={{ display: "block", color: "inherit", textDecoration: "none" }}
              >
                <div className="property-image">
                  <img src={property.image} alt={`${property.name}, ${property.category} design concept in ${property.location}`} />
                  <span className="property-type">{property.category}</span>
                  <span className="property-arrow desktop-arrow">↗</span>
                </div>

                <div className="property-info">
                  <div>
                    <h3>{property.name}</h3>
                    <p>{property.location}</p>
                  </div>
                  <span className="property-price">{property.price}</span>
                </div>
              </Link>
            </article>
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: "45px", display: "flex", justifyContent: "center", gap: "28px", flexWrap: "wrap" }}>
          {filter !== "Apartment" && (
            <Link href="/properties" className="text-link">
              VIEW ALL VILLAS <span className="desktop-arrow">↗</span>
            </Link>
          )}
          {filter !== "Villa" && (
            <Link href="/apartments" className="text-link">
              VIEW ALL APARTMENTS <span className="desktop-arrow">↗</span>
            </Link>
          )}
        </div>
      </section>

      <section id="about" className="about">
        <div className="about-image" />
        <div className="about-content">
          <p className="eyebrow light">THE NOVA PHILOSOPHY</p>
          <h2>
            Architecture
            <br />
            meets <em>emotion.</em>
          </h2>
          <p>
            We look beyond the walls and the
            floor plans. We discover places with
            character, purpose and a sense of
            belonging.
          </p>
          <Link href="/about" className="light-button">
            GET TO KNOW US <span className="desktop-arrow">↗</span>
          </Link>
        </div>
      </section>

      <section id="contact" className="contact section-padding">
        <p className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</p>
        <h2>
          Find your
          <br />
          <em>somewhere.</em>
        </h2>
        <Link href="/contact" className="contact-button">
          GET IN TOUCH <span className="desktop-arrow">↗</span>
        </Link>
      </section>

      <footer>
        <Link href="/" className="logo footer-logo">
          NOVA<span>.</span>
          <small>ESTATES</small>
        </Link>
        <p>© 2026 NOVA ESTATES. CONCEPT WEBSITE.</p>
        <Link href="/contact">CONTACT NOVA <span className="desktop-arrow">↗</span></Link>
      </footer>
    </main>
  );
}
