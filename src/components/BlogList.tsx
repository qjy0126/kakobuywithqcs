import Link from "next/link";
import { posts } from "@/data/posts";
import styles from "./BlogList.module.css";

type Props = {
  limit?: number;
  title?: string;
};

export function BlogList({ limit, title = "Latest Kakobuy Guides & 2026 Market Insights" }: Props) {
  const items = typeof limit === "number" ? posts.slice(0, limit) : posts;

  return (
    <section className="section">
      <div className="container">
        <h2 className="sectionTitle">{title}</h2>
        <ul className={styles.list}>
          {items.map((post) => (
            <li key={post.slug}>
              <Link href={`/blog/${post.slug}/`}>
                <span>{post.title}</span>
                <time dateTime={post.date}>
                  {new Date(post.date).toLocaleDateString("en-US", {
                    month: "2-digit",
                    day: "2-digit",
                    year: "numeric",
                  })}
                </time>
              </Link>
            </li>
          ))}
        </ul>
        {limit ? (
          <p className={styles.more}>
            <Link href="/blog/">Explore All Guides →</Link>
          </p>
        ) : null}
      </div>
    </section>
  );
}
