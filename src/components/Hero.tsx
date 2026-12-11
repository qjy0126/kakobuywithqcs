import { siteConfig } from "@/data/site";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section className={`${styles.hero} riseIn`}>
      <div className="container">
        <h1>
          Kakobuy Spreadsheet {siteConfig.year}：{siteConfig.itemCountLabel} Best Finds with QC
          Photos
        </h1>
        <p className={styles.lead}>
          ⚡️ Stop Lagging! We’ve upgraded the product library into a lightning-fast browsing
          experience powered by Kakobuy Hunt finds.
        </p>
        <a
          href={siteConfig.catalogFindsUrl}
          className={styles.cta}
          target="_blank"
          rel="noreferrer"
        >
          Explore {siteConfig.exploreCountLabel} Items (No Lag)
        </a>
        <p className={styles.tip}>
          New to Kakobuy? Register with invite{" "}
          <a href={siteConfig.inviteUrl} target="_blank" rel="noreferrer">
            {siteConfig.inviteCode}
          </a>
          . Prefer the original Google Sheet?{" "}
          <a href={siteConfig.sheetUrl}>Click here to access</a>.{" "}
          <strong>Pro Tip:</strong> Our web-based catalog updates in real-time and loads 10x faster
          than the spreadsheet.
        </p>
      </div>
    </section>
  );
}
