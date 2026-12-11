import { siteConfig } from "@/data/site";
import styles from "./ValueProps.module.css";

const items = [
  {
    title: `${siteConfig.itemCountLabel} Curated Finds`,
    text: "Massive collections covering sneakers, streetwear, jerseys, accessories, bags, and trending fashion items.",
  },
  {
    title: "Integrated QC Photos",
    text: "View inspection photo placeholders before ordering so you can compare batches and seller quality more confidently.",
  },
  {
    title: "Faster Than Google Sheets",
    text: "Our catalog layout eliminates slow spreadsheet loading and improves mobile browsing speed.",
  },
  {
    title: "Direct Kakobuy Checkout",
    text: "After previewing products, jump to Kakobuy for secure purchasing and international shipping.",
  },
];

export function ValueProps() {
  return (
    <section className={`section ${styles.wrap}`}>
      <div className="container">
        <h2 className="sectionTitle">
          Kakobuy Spreadsheets, Verified Links & Tools ({siteConfig.year})
        </h2>
        <p className="sectionLead">
          Searching for a faster and more organized Kakobuy Spreadsheet experience in{" "}
          {siteConfig.year}? Our platform transforms traditional spreadsheet links into a
          structured browsing system with product previews, QC photos, and categorized
          collections.
        </p>
        <div className={styles.grid}>
          {items.map((item) => (
            <article key={item.title} className={styles.card}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
