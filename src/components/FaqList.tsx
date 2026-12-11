import { faqs } from "@/data/faqs";
import styles from "./FaqList.module.css";

export function FaqList() {
  return (
    <section className="section">
      <div className="container">
        <h2 className="sectionTitle">Frequently Asked Questions</h2>
        <div className={styles.list}>
          {faqs.map((faq) => (
            <details key={faq.question} className={styles.item}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
