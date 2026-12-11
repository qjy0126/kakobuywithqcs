import { BlogList } from "@/components/BlogList";
import { CategoryGrid } from "@/components/CategoryGrid";
import { FaqList } from "@/components/FaqList";
import { Hero } from "@/components/Hero";
import { LinkConverter } from "@/components/LinkConverter";
import { PromoBlock } from "@/components/PromoBlock";
import { ValueProps } from "@/components/ValueProps";
import { siteConfig } from "@/data/site";
import styles from "./page.module.css";

export default function HomePage() {
  return (
    <>
      <Hero />
      <CategoryGrid />
      <ValueProps />
      <PromoBlock />
      <LinkConverter />
      <FaqList />
      <section className="section">
        <div className={`container ${styles.tutorial}`}>
          <h2 className="sectionTitle">Watch the Kakobuy Tutorial</h2>
          <p className="sectionLead">
            This placeholder video area introduces browsing the {siteConfig.brandShort} catalog
            and exploring product listings before you review QC examples.
          </p>
          <div className={styles.video}>Tutorial video placeholder</div>
        </div>
      </section>
      <BlogList limit={6} />
    </>
  );
}
