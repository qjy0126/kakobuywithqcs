import Link from "next/link";
import type { Product } from "@/data/products";
import { PlaceholderMedia } from "./PlaceholderMedia";
import styles from "./ProductCard.module.css";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/product/${product.slug}/`} className={styles.card}>
      <PlaceholderMedia label={product.shortLabel} tone={product.tone} />
      <div className={styles.meta}>
        <h3>{product.name}</h3>
        <p>{product.priceLabel}</p>
      </div>
    </Link>
  );
}
