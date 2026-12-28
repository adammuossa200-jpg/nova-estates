import Link from "next/link";
import { apartments } from "../apartments";
import styles from "../properties/properties.module.css";

export default function ApartmentsPage() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <p className={styles.eyebrow}>THE NOVA COLLECTION</p>
          <h1>Considered spaces.<br />Elevated living.</h1>
          <p className={styles.heroText}>
            Explore our collection of thoughtfully selected apartments
            across Cairo&apos;s most desirable neighbourhoods.
          </p>
          <a href="#collection" className={styles.heroButton}>
            Explore apartments <span className="desktop-arrow">↗</span>
          </a>
        </div>
        <div className={styles.heroBottom}>
          <span>SELECTED APARTMENTS · EGYPT</span>
          <span>01 — {apartments.length.toString().padStart(2, "0")}</span>
        </div>
      </section>

      <section className={styles.collection} id="collection">
        <div className={styles.sectionHeading}>
          <div>
            <p className={styles.eyebrow}>FIND YOUR PLACE</p>
            <h2>Our apartments</h2>
          </div>
          <p className={styles.collectionIntro}>
            A considered selection of distinctive apartments,
            each with its own character.
          </p>
        </div>

        <div className={styles.resultsLine}>
          <span>SELECTED RESIDENCES</span>
          <span>{apartments.length.toString().padStart(2, "0")} APARTMENTS</span>
        </div>

        <div className={styles.grid}>
          {apartments.map((apartment, index) => (
            <article className={styles.card} key={apartment.id}>
              <Link href={`/properties/${apartment.id}`} className={styles.imageLink}>
                <div
                  className={styles.cardImage}
                  style={{ backgroundImage: `url("${apartment.image}")` }}
                >
                  <span className={styles.cardNumber}>0{index + 1}</span>
                  <span className={`${styles.imageArrow} desktop-arrow`}>↗</span>
                </div>
              </Link>

              <div className={styles.cardInfo}>
                <div className={styles.cardTop}>
                  <div>
                    <p className={styles.cardLocation}>{apartment.location}</p>
                    <h3>{apartment.name}</h3>
                  </div>
                  <span className={styles.cardType}>Apartment</span>
                </div>

                <div className={styles.cardFeatures}>
                  <span>{apartment.beds} Bedrooms</span>
                  <span>{apartment.baths} Bathrooms</span>
                  <span>{apartment.size}</span>
                </div>

                <div className={styles.cardBottom}>
                  <div>
                    <p className={styles.priceLabel}>ASKING PRICE</p>
                    <p className={styles.price}>{apartment.price}</p>
                  </div>
                  <Link href={`/properties/${apartment.id}`} className={styles.viewLink}>
                    View property <span className="desktop-arrow">↗</span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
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
