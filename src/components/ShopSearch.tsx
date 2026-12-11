"use client";

import { useMemo, useState } from "react";
import type { Product } from "@/data/products";
import { filterProducts } from "@/lib/search";
import { ProductGrid } from "./ProductGrid";
import styles from "./ShopSearch.module.css";

export function ShopSearch({ products }: { products: Product[] }) {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => filterProducts(query, products), [query, products]);

  return (
    <div>
      <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
        <label className="srOnly" htmlFor="shop-search">
          Search products
        </label>
        <input
          id="shop-search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search products…"
        />
        <button type="submit">Search</button>
      </form>
      <ProductGrid products={filtered} />
    </div>
  );
}
