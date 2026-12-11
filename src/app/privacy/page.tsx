import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import styles from "../legal.module.css";

export const metadata: Metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPage() {
  return (
    <section className="section">
      <div className={`container ${styles.prose}`}>
        <h1>Privacy Policy</h1>
        <p>
          {siteConfig.brandName} ({siteConfig.domain}) is an independent product discovery
          directory. This page explains how visitor information may be handled on this static
          website.
        </p>
        <h2>Information we collect</h2>
        <p>
          This site is designed to run as a static front end. Basic analytics or hosting logs may
          be collected by your hosting provider. We do not intentionally collect payment details or
          Kakobuy account credentials.
        </p>
        <h2>Cookies and local storage</h2>
        <p>
          The bookmark reminder and navigation interactions are client-side only. Third-party embeds
          or affiliate redirects you choose to open may set their own cookies.
        </p>
        <h2>External links</h2>
        <p>
          Product and support links may lead to third-party marketplaces or Kakobuy. Their privacy
          practices are governed by those sites, not by {siteConfig.brandName}.
        </p>
        <h2>Contact</h2>
        <p>
          For privacy questions about this directory, use the support entry point configured in{" "}
          <code>src/data/site.ts</code>.
        </p>
      </div>
    </section>
  );
}
