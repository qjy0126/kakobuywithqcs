import { categories, homeCategoryOrder } from "@/data/categories";
import { siteConfig } from "@/data/site";
import { PlaceholderMedia } from "./PlaceholderMedia";
import styles from "./CategoryGrid.module.css";

const tones: Record<string, string> = {
  shoes: "#1f2937",
  "t-shirts": "#9f1239",
  sets: "#1e3a8a",
  underpants: "#44403c",
  hoodies: "#1c1917",
  jackets: "#365314",
  jersey: "#14532d",
  accessories: "#7c2d12",
  "pants-shorts": "#78350f",
  headwear: "#0f172a",
  "other-stuff": "#155e75",
};

const huntPaths: Record<string, string> = {
  shoes: "shoes/",
  "t-shirts": "t-shirts/",
  sets: "sets/",
  underpants: "other/",
  hoodies: "hoodies/",
  jackets: "jackets/",
  jersey: "other/",
  accessories: "accessories/",
  "pants-shorts": "pants/",
  headwear: "headwear/",
  "other-stuff": "other/",
};

export function CategoryGrid() {
  const ordered = homeCategoryOrder
    .map((slug) => categories.find((c) => c.slug === slug))
    .filter(Boolean);

  return (
    <section className="section">
      <div className="container">
        <h2 className="sectionTitle">Explore Our Categories</h2>
        <div className={styles.grid}>
          {ordered.map((category) =>
            category ? (
              <a
                key={category.slug}
                href={`https://kakobuyhunt.com/${huntPaths[category.slug] ?? "finds/"}`}
                className={styles.card}
                target="_blank"
                rel="noreferrer"
              >
                <PlaceholderMedia
                  label={category.name}
                  tone={tones[category.slug] ?? "#1f2937"}
                />
                <span className={styles.name}>{category.name}</span>
              </a>
            ) : null,
          )}
          <a
            href={siteConfig.catalogFindsUrl}
            className={`${styles.card} ${styles.all}`}
            target="_blank"
            rel="noreferrer"
          >
            <PlaceholderMedia label="ALL PRODUCT" tone="#e11d2e" />
            <span className={styles.name}>ALL PRODUCT</span>
          </a>
        </div>
      </div>
    </section>
  );
}
