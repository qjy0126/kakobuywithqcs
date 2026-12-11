import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PlaceholderMedia } from "@/components/PlaceholderMedia";
import { getCategory } from "@/data/categories";
import { getProduct, products } from "@/data/products";
import { siteConfig } from "@/data/site";
import styles from "./page.module.css";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Product" };
  return {
    title: product.name,
    description: `${product.name} placeholder listing with QC photo previews.`,
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const category = getCategory(product.categorySlug);
  const buyUrl =
    product.buyUrl === "#" || !product.buyUrl ? siteConfig.inviteUrl : product.buyUrl;
  const external = buyUrl.startsWith("http");

  return (
    <section className="section">
      <div className={`container ${styles.layout}`}>
        <PlaceholderMedia label={product.shortLabel} tone={product.tone} />
        <div>
          {category ? (
            <Link href={`/category/${category.slug}/`} className={styles.crumb}>
              {category.name}
            </Link>
          ) : null}
          <h1>{product.name}</h1>
          <p className={styles.price}>{product.priceLabel}</p>
          <p className={styles.copy}>
            Placeholder product detail for kakobuywithqcs. Buy CTA opens the Kakobuy invite link
            until individual product URLs are added.
          </p>
          <div className={styles.tags}>
            {product.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
          <a
            className={styles.buy}
            href={buyUrl}
            target={external ? "_blank" : undefined}
            rel={external ? "noreferrer" : undefined}
          >
            Buy on Kakobuy
          </a>
          <h2>QC Photos</h2>
          <div className={styles.qc}>
            {product.qcLabels.map((label, index) => (
              <PlaceholderMedia
                key={label}
                label={label}
                tone={index % 2 === 0 ? product.tone : "#374151"}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
