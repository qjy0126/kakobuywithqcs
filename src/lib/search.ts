import type { Product } from "@/data/products";

export function filterProducts(query: string, items: Product[]): Product[] {
  const q = query.trim().toLowerCase();
  if (!q) return items;
  return items.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.tags.some((t) => t.toLowerCase().includes(q)) ||
      p.categorySlug.toLowerCase().includes(q),
  );
}
