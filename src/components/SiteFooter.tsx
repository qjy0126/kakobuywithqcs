import Link from "next/link";
import { categories } from "@/data/categories";
import { siteConfig } from "@/data/site";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div>
          <h3>Categories</h3>
          <div className={styles.links}>
            {categories.slice(0, 10).map((c) => (
              <Link key={c.slug} href={`/category/${c.slug}/`}>
                {c.name}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h3>Browse</h3>
          <div className={styles.links}>
            <Link href="/">Home</Link>
            <Link href="/shop/">Shop All Finds</Link>
            <Link href="/blog/">Latest Guides</Link>
          </div>
        </div>
        <div>
          <h3>Help & Information</h3>
          <div className={styles.links}>
            <Link href="/privacy/">Privacy Policy</Link>
            <Link href="/terms/">Terms & Disclaimer</Link>
          </div>
        </div>
      </div>
      <div className={`container ${styles.legal}`}>
        <p>
          {siteConfig.brandName} is an independent product discovery and sourcing information
          directory. It organizes product links from third-party marketplaces into searchable
          categories and brand collections. It does not manufacture or directly sell listed
          products, process payments, manage orders, or provide warehouse and shipping services.
        </p>
        <p>
          This website is not the official Kakobuy website and is not affiliated with, endorsed
          by, or operated by Kakobuy. Some external links may generate promotional commissions.
        </p>
        <p className={styles.copy}>
          © {siteConfig.year} {siteConfig.brandName}. All rights reserved.{" "}
          {siteConfig.domain}
        </p>
      </div>
    </footer>
  );
}
