
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./nova-navbar.module.css";

const links = [
  { href: "/", label: "Home" },
  { href: "/properties", label: "Our Villas" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function NovaNavbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={styles.navbar}>
        <Link
          href="/"
          className={styles.logo}
          onClick={() => setMenuOpen(false)}
        >
          NOVA<span>.</span>
          <small>ESTATES</small>
        </Link>

        <nav className={styles.desktopNav} aria-label="Main navigation">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={
                pathname === link.href ||
                (link.href === "/properties" &&
                  pathname.startsWith("/properties/"))
                  ? styles.active
                  : ""
              }
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link href="/contact" className={styles.cta}>
          Get in touch <span>↗</span>
        </Link>

        <button
          type="button"
          className={styles.menuButton}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className={menuOpen ? styles.menuOpen : ""}></span>
          <span className={menuOpen ? styles.menuOpen : ""}></span>
        </button>
      </div>

      <div
        id="mobile-navigation"
        className={`${styles.mobileNav} ${
          menuOpen ? styles.mobileNavOpen : ""
        }`}
      >
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={
              pathname === link.href ||
              (link.href === "/properties" &&
                pathname.startsWith("/properties/"))
                ? styles.mobileActive
                : ""
            }
            onClick={() => setMenuOpen(false)}
          >
            {link.label}
            <span>↗</span>
          </Link>
        ))}

        <Link
          href="/contact"
          className={styles.mobileCta}
          onClick={() => setMenuOpen(false)}
        >
          Get in touch ↗
        </Link>
      </div>
    </header>
  );
}
