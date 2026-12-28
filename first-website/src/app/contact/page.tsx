
"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "./contact.module.css";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <p className={styles.eyebrow}>LET'S START A CONVERSATION</p>
          <h1>
            Every great story<br />
            starts <em>somewhere.</em>
          </h1>
          <p>
            Have a question or simply want to explore?
            We'd love to hear from you.
          </p>
        </div>
        <span className={styles.heroLabel}>
          NOVA ESTATES · CONTACT
        </span>
      </section>

      <section className={styles.contactSection}>
        <div className={styles.contactInfo}>
          <p className={styles.eyebrow}>GET IN TOUCH</p>
          <h2>Let's make<br />something happen.</h2>

          <p className={styles.description}>
            Whether you're exploring our collection or
            just curious about NOVA, leave us a message.
          </p>

          <div className={styles.infoItem}>
            <span>EMAIL</span>
            <a href="mailto:hello@novaestates.example">
              hello@novaestates.example
            </a>
          </div>

          <div className={styles.infoItem}>
            <span>LOCATION</span>
            <p>Cairo, Egypt</p>
          </div>

          <div className={styles.infoItem}>
            <span>FOLLOW OUR JOURNEY</span>
            <div className={styles.socials}>
              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">
                Instagram <span className="desktop-arrow">↗</span>
              </a>
              <a href="https://www.pinterest.com/" target="_blank" rel="noreferrer">
                Pinterest <span className="desktop-arrow">↗</span>
              </a>
            </div>
          </div>
        </div>

        <div className={styles.formContainer}>
          <p className={styles.eyebrow}>SEND AN ENQUIRY</p>

          {submitted ? (
            <div className={styles.success}>
              <span className={styles.successIcon}>✓</span>
              <h3>Thank you.</h3>
              <p>
                Your demonstration message has been submitted.
                This is a practice form and no message was actually sent.
              </p>
              <button
                type="button"
                className={styles.resetButton}
                onClick={() => setSubmitted(false)}
              >
                SEND ANOTHER MESSAGE <span className="desktop-arrow">↗</span>
              </button>
            </div>
          ) : (
            <form className={styles.form} onSubmit={handleSubmit}>
              <div className={styles.field}>
                <label htmlFor="name">YOUR NAME</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Enter your name"
                  required
                />
              </div>

              <div className={styles.field}>
                <label htmlFor="email">EMAIL ADDRESS</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  required
                />
              </div>

              <div className={styles.field}>
                <label htmlFor="subject">SUBJECT</label>
                <select id="subject" name="subject" required defaultValue="">
                  <option value="" disabled>Select a subject</option>
                  <option value="property">Property enquiry</option>
                  <option value="general">General question</option>
                  <option value="other">Something else</option>
                </select>
              </div>

              <div className={styles.field}>
                <label htmlFor="message">YOUR MESSAGE</label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Tell us how we can help..."
                  rows={5}
                  required
                />
              </div>

              <button type="submit" className={styles.submitButton}>
                SEND MESSAGE <span className="desktop-arrow">↗</span>
              </button>
            </form>
          )}
        </div>
      </section>

      <section className={styles.bottomBanner}>
        <p className={styles.eyebrow}>THE NOVA COLLECTION</p>
        <h2>Discover a different<br />way of living.</h2>
        <Link href="/properties" className={styles.bannerButton}>
          EXPLORE OUR VILLAS <span className="desktop-arrow">↗</span>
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
