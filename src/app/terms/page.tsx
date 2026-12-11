import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import styles from "../legal.module.css";

export const metadata: Metadata = {
  title: "Terms & Disclaimer",
};

export default function TermsPage() {
  return (
    <section className="section">
      <div className={`container ${styles.prose}`}>
        <h1>Terms & Disclaimer</h1>
        <p>
          {siteConfig.brandName} is an independent product discovery and sourcing information
          directory operating at {siteConfig.domain}.
        </p>
        <h2>No official affiliation</h2>
        <p>
          This website is not the official Kakobuy website and is not affiliated with, endorsed by,
          or operated by Kakobuy. Product purchasing, warehouse storage, QC inspection, parcel
          consolidation, and international delivery are handled by third parties.
        </p>
        <h2>Informational listings</h2>
        <p>
          Listings, prices, QC references, and promotional codes shown on this site may be
          placeholders or outdated. Always verify details on the destination marketplace or agent
          before ordering.
        </p>
        <h2>Affiliate disclosure</h2>
        <p>
          Some external links may generate promotional commissions. Commissions do not change the
          price you pay and do not mean we control seller quality.
        </p>
        <h2>Limitation of liability</h2>
        <p>
          Use this directory at your own risk. We are not responsible for lost parcels, customs
          outcomes, seller disputes, or changes made by third-party platforms.
        </p>
      </div>
    </section>
  );
}
