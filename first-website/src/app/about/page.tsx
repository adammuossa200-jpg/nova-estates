
import Link from "next/link";
import styles from "./about.module.css";

export default function AboutPage() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <p className={styles.eyebrow}>THE STORY OF NOVA</p>
          <h1>More than a home.<br />A way of living.</h1>
          <p>
            We believe exceptional homes are not simply places
            to live. They are spaces that inspire, connect and
            become part of your story.
          </p>
        </div>
        <span className={styles.heroLabel}>
          A DIFFERENT PERSPECTIVE ON LIVING
        </span>
      </section>

      <section className={styles.intro}>
        <div className={styles.introLabel}>
          <p className={styles.eyebrow}>WHO WE ARE</p>
          <span>01 / OUR PHILOSOPHY</span>
        </div>

        <div className={styles.introContent}>
          <h2>Spaces with purpose.<br />Homes with character.</h2>
          <p>
            NOVA ESTATES is a fictional luxury real estate
            brand created around a simple idea: every home
            should have its own identity.
          </p>
          <p>
            From contemporary architectural residences to
            Mediterranean-inspired villas, our imaginary
            collection celebrates thoughtful design,
            beautiful surroundings and timeless style.
          </p>
        </div>
      </section>

      <section className={styles.imageSection}>
        <div className={styles.image}></div>
        <div className={styles.imageCaption}>
          <span>ARCHITECTURE · DESIGN · LIFESTYLE</span>
          <span>02 / THE NOVA VISION</span>
        </div>
      </section>

      <section className={styles.values}>
        <div className={styles.valuesHeading}>
          <p className={styles.eyebrow}>WHAT DEFINES US</p>
          <h2>Our philosophy</h2>
        </div>

        <div className={styles.valueGrid}>
          <article>
            <span>01</span>
            <h3>Architecture</h3>
            <p>
              We celebrate distinctive architecture and
              homes designed with intention.
            </p>
          </article>

          <article>
            <span>02</span>
            <h3>Quality</h3>
            <p>
              Every detail matters, from materials and
              finishes to the spaces we create.
            </p>
          </article>

          <article>
            <span>03</span>
            <h3>Experience</h3>
            <p>
              A home is more than its walls. It is the
              atmosphere and lifestyle it creates.
            </p>
          </article>
        </div>
      </section>

      <section className={styles.quote}>
        <p className={styles.eyebrow}>THE NOVA PRINCIPLE</p>
        <h2>
          "The right space can<br />
          change everything."
        </h2>
        <span>NOVA ESTATES</span>
      </section>

      <section className={styles.cta}>
        <p className={styles.eyebrow}>DISCOVER THE COLLECTION</p>
        <h2>Find your next<br />inspiration.</h2>
        <Link href="/properties" className={styles.ctaButton}>
          Explore our villas <span className="desktop-arrow">↗</span>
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
