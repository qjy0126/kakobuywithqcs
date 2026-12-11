export type Post = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  body: string;
};

export const posts: Post[] = [
  {
    slug: "express-shipping-worth-it",
    title: "Speed vs. Wallet: Is Express Shipping Actually Worth the Extra Cash?",
    date: "2026-12-09",
    excerpt:
      "A practical look at when faster lines pay off for light parcels versus heavy hauls.",
    body: "Express shipping can feel expensive until a deadline forces the decision. For light parcels under 1kg headed to major hubs, the uplift is often modest and delivery reliability improves. For heavy hauls, compare volumetric weight first — vacuum sealing and removing boxes can shrink the quote more than switching lines. Always check restricted-item rules before paying for speed.",
  },
  {
    slug: "interface-ux-deep-dive",
    title: "Is the Kakobuy Interface Actually Built for Humans? A UX Deep Dive",
    date: "2026-12-07",
    excerpt:
      "Navigation patterns, warehouse screenshots, and where beginners usually get stuck.",
    body: "Most friction appears when buyers jump between product pages, warehouse photos, and shipping estimators. Bookmarking this catalog helps you keep finds organized before checkout. Use consistent naming in notes, save QC albums by batch, and only consolidate once sizes and defects are confirmed.",
  },
  {
    slug: "vacuum-sealing-haul",
    title: "I Ditched Standard Packaging: Why Vacuum Sealing Changed My Haul Forever",
    date: "2026-12-07",
    excerpt:
      "How vacuum sealing cut volumetric weight without wrecking soft goods.",
    body: "Vacuum sealing works best on hoodies, tees, and soft accessories. Avoid crushing structured sneakers or items with fragile hardware. Ask for photos after sealing so you can confirm creases and hardware placement before the parcel leaves the warehouse.",
  },
  {
    slug: "heavy-haul-over-3000g",
    title: "Heavy Haul Shipping: Tips for Packages Over 3000g",
    date: "2026-12-05",
    excerpt:
      "Split strategies, line comparisons, and declaration habits for heavier parcels.",
    body: "Once a haul crosses 3000g, line choice matters more than coupon codes. Split by density: shoes in one parcel, soft goods in another. Keep declarations consistent with invoice value and destination rules. Re-weigh after removing hangers and shoe trees.",
  },
  {
    slug: "restricted-brand-policies",
    title: "Restricted Brand Policies: Are They Stricter Than Competitors?",
    date: "2026-12-05",
    excerpt:
      "How policy pages change and what to verify before you submit an order.",
    body: "Restricted lists shift. Before ordering a logo-heavy piece, check the agent policy page the same day. If a seller listing looks risky, ask support with the product link. Catalog pages here are discovery tools — purchasing rules always come from the agent.",
  },
  {
    slug: "qc-checklist-beginners",
    title: "QC Checklist for Beginners: Never Ship Blind Again",
    date: "2026-12-03",
    excerpt:
      "A simple inspection list covering logos, stitching, sizing, and packaging.",
    body: "Open every QC album before submitting. Check logos for spacing, stitching for loose threads, and size tags against the seller chart. Compare color under warehouse lighting vs. product photos. If anything looks off, request new angles before you ship.",
  },
];

export function getPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}
