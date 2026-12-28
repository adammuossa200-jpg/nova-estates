
import Link from "next/link";
import { notFound } from "next/navigation";
import { villas } from "../villas";
import styles from "../properties.module.css";

export function generateStaticParams() {
  return villas.map((villa) => ({
    id: villa.id,
  }));
}

export default async function VillaDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const villa = villas.find((item) => item.id === id);

  if (!villa) {
    notFound();
  }

  return (
    <main className={styles.page}>
      <section
        style={{
          minHeight: "520px",
          backgroundImage: `linear-gradient(90deg, rgba(18,24,19,.65), rgba(18,24,19,.05)), url("${villa.image}")`,
          backgroundPosition: "center",
          backgroundSize: "cover",
          display: "flex",
          alignItems: "end",
          padding: "70px 9%",
          color: "white",
        }}
      >
        <div>
          <p className={styles.eyebrow}>NOVA ESTATES COLLECTION</p>
          <h1
            style={{
              fontFamily: "Georgia, serif",
              fontSize: "clamp(42px, 7vw, 76px)",
              fontWeight: 400,
              margin: "0 0 15px",
            }}
          >
            {villa.name}
          </h1>
          <p>{villa.location}</p>
        </div>
      </section>

      <section className={styles.collection}>
        <Link
          href="/properties"
          style={{
            color: "#8c7354",
            textDecoration: "none",
            fontSize: "12px",
          }}
        >
          ← Back to all villas
        </Link>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "60px",
            marginTop: "55px",
          }}
        >
          <div>
            <p className={styles.eyebrow}>THE RESIDENCE</p>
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
              {villa.description}
            </p>
          </div>

          <div style={{ borderTop: "1px solid #deded5", paddingTop: "25px" }}>
            <p className={styles.eyebrow}>PROPERTY OVERVIEW</p>
            <h3 style={{ fontFamily: "Georgia, serif", fontSize: "30px", fontWeight: 400 }}>
              {villa.price}
            </h3>
            <p>{villa.beds} Bedrooms</p>
            <p>{villa.baths} Bathrooms</p>
            <p>{villa.size} Built-up area</p>
            <p>{villa.type} architecture</p>
            <p>{villa.location}</p>
          </div>
        </div>

        <div style={{ marginTop: "70px" }}>
          <Link href="/contact" className={styles.ctaButton}>
            Enquire about this villa <span className="desktop-arrow">↗</span>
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
