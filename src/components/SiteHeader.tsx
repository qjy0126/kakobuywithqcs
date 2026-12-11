"use client";

import Link from "next/link";
import { useState } from "react";
import { getCategoriesByGroup } from "@/data/categories";
import { siteConfig } from "@/data/site";
import styles from "./SiteHeader.module.css";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const apparel = getCategoriesByGroup("apparel");
  const lifestyle = getCategoriesByGroup("lifestyle");
  const domainParts = siteConfig.domain.split("kakobuywithqcs");

  return (
    <header className={styles.header}>
      <div className={`container ${styles.row}`}>
        <button
          type="button"
          className={styles.menuBtn}
          aria-expanded={open}
          aria-label="Open menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>

        <Link href="/" className={styles.brand} onClick={() => setOpen(false)}>
          <span className={styles.brandMain}>
            <em>Kakobuy</em> Spreadsheet
          </span>
          <span className={styles.domain}>
            {domainParts[0]}
            <strong>kakobuywithqcs</strong>
            {domainParts[1] ?? ""}
          </span>
        </Link>

        <nav className={styles.desktopNav} aria-label="Primary">
          <Link href="/">Home</Link>
          <Link href="/shop/">Shop All</Link>
          <div className={styles.dropdown}>
            <span>Apparel</span>
            <div className={styles.panel}>
              {apparel.map((c) => (
                <Link key={c.slug} href={`/category/${c.slug}/`}>
                  {c.name}
                </Link>
              ))}
            </div>
          </div>
          <div className={styles.dropdown}>
            <span>Lifestyle</span>
            <div className={styles.panel}>
              {lifestyle.map((c) => (
                <Link key={c.slug} href={`/category/${c.slug}/`}>
                  {c.name}
                </Link>
              ))}
            </div>
          </div>
          <Link href="/blog/">Blog</Link>
        </nav>
      </div>

      {open ? (
        <div className={styles.mobileNav}>
          <Link href="/" onClick={() => setOpen(false)}>
            Home
          </Link>
          <Link href="/shop/" onClick={() => setOpen(false)}>
            Shop All
          </Link>
          <p className={styles.group}>Apparel</p>
          {apparel.map((c) => (
            <Link key={c.slug} href={`/category/${c.slug}/`} onClick={() => setOpen(false)}>
              {c.name}
            </Link>
          ))}
          <p className={styles.group}>Lifestyle</p>
          {lifestyle.map((c) => (
            <Link key={c.slug} href={`/category/${c.slug}/`} onClick={() => setOpen(false)}>
              {c.name}
            </Link>
          ))}
          <Link href="/blog/" onClick={() => setOpen(false)}>
            Blog
          </Link>
        </div>
      ) : null}
    </header>
  );
}
