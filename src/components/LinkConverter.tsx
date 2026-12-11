import styles from "./LinkConverter.module.css";

const points = [
  {
    title: "Supports Major Chinese Marketplaces",
    text: "Compatible with Taobao, Weidian, 1688, and many frequently shared spreadsheet links.",
  },
  {
    title: "Works Across Communities",
    text: "Useful for Reddit threads, Discord servers, Telegram groups, spreadsheets, and fashion forums.",
  },
  {
    title: "Cleaner Shopping Workflow",
    text: "Reduce repetitive copy-paste actions and open supported products much faster.",
  },
  {
    title: "Designed for Safer Browsing",
    text: "The tool focuses purely on supported link conversion without bypassing marketplace protections.",
  },
];

export function LinkConverter() {
  return (
    <section className="section">
      <div className="container">
        <h2 className="sectionTitle">Kakobuy Spreadsheet Link Converter Tool</h2>
        <p className="sectionLead">
          Our converter simplifies opening Taobao, Weidian, and 1688 links through Kakobuy.
          Marketplace link detected → automatic conversion → Kakobuy-compatible page opens
          instantly.
        </p>
        <div className={styles.grid}>
          {points.map((point) => (
            <article key={point.title} className={styles.card}>
              <h3>{point.title}</h3>
              <p>{point.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
