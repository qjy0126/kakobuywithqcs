import type { Metadata } from "next";
import { ShopSearch } from "@/components/ShopSearch";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "Shop All Finds",
  description: "Browse placeholder Kakobuy spreadsheet finds across every category.",
};

export default function ShopPage() {
  return (
    <section className="section">
      <div className="container">
        <h1 className="sectionTitle">Shop All Finds</h1>
        <p className="sectionLead">
          Search curated placeholder products. Replace buy links later in{" "}
          <code>src/data/products.ts</code>.
        </p>
        <ShopSearch products={products} />
      </div>
    </section>
  );
}
