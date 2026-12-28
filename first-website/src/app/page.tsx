
"use client";

import { useState } from "react";
import Link from "next/link";

const properties = [
  {
    id: 1,
    name: "The Glass Residence",
    location: "New Cairo, Egypt",
    type: "Villa",
    price: "EGP 28,500,000",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85",
  },
  {
    id: 2,
    name: "Casa del Sol",
    location: "Sheikh Zayed, Egypt",
    type: "Villa",
    price: "EGP 19,800,000",
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=85",
  },
  {
    id: 3,
    name: "The Urban Residence",
    location: "New Cairo, Egypt",
    type: "Villa",
    price: "EGP 8,200,000",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85",
  },
  {
    id: 4,
    name: "The Atria Residence",
    location: "New Cairo, Egypt",
    type: "Apartment",
    price: "EGP 12,400,000",
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&q=85",
  },
  {
    id: 5,
    name: "The Nile View Penthouse",
    location: "Maadi, Cairo, Egypt",
    type: "Apartment",
    price: "EGP 18,900,000",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85",
  },
  {
    id: 6,
    name: "The District Loft",
    location: "New Cairo, Egypt",
    type: "Apartment",
    price: "EGP 9,600,000",
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=85",
  },
  {
    id: 7,
    name: "Westown Residence",
    location: "Sheikh Zayed, Egypt",
    type: "Apartment",
    price: "EGP 11,200,000",
    image:
      "https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&w=1400&q=85",
  },
  {
    id: 8,
    name: "The Courtyard Apartment",
    location: "New Cairo, Egypt",
    type: "Apartment",
    price: "EGP 7,800,000",
    image:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=85",
  },
];

export default function Home() {
  const [filter, setFilter] = useState("All");

  const filteredProperties =
    filter === "All"
      ? properties
      : properties.filter((property) => property.type === filter);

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
            A considered collection of exceptional
            properties, designed for the way you
            want to live.
          </p>

          <a href="#collection" className="light-button">
            EXPLORE COLLECTION <span className="desktop-arrow">↗</span>
          </a>
        </div>

        <div className="hero-bottom">
          <span>01 — {properties.length.toString().padStart(2, "0")} / SELECTED PROPERTIES</span>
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
              At Nova Estates, we believe a home is
              more than an address. It is a reflection
              of who you are and how you choose to live.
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
            {properties.length.toString().padStart(2, "0")} SELECTED PROPERTIES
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
              <div className="property-image">
                <img src={property.image} alt={property.name} />
                <span className="property-type">{property.type}</span>
                <span className="property-arrow desktop-arrow">↗</span>
              </div>

              <div className="property-info">
                <div>
                  <h3>{property.name}</h3>
                  <p>{property.location}</p>
                </div>
                <span className="property-price">{property.price}</span>
              </div>
            </article>
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: "45px" }}>
          {filter === "Apartment" ? (
            <Link href="/apartments" className="text-link">
              VIEW ALL APARTMENTS <span className="desktop-arrow">↗</span>
            </Link>
          ) : (
            <Link href="/properties" className="text-link">
              VIEW ALL VILLAS <span className="desktop-arrow">↗</span>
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
