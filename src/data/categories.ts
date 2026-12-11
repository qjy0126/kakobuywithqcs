export type Category = {
  slug: string;
  name: string;
  group: "apparel" | "lifestyle";
  image: string;
  blurb: string;
};

export const categories: Category[] = [
  {
    slug: "shoes",
    name: "Shoes",
    group: "apparel",
    image: "/placeholders/shoes.svg",
    blurb: "Sneakers, runners, and premium factory batches with QC previews.",
  },
  {
    slug: "t-shirts",
    name: "T-Shirts",
    group: "apparel",
    image: "/placeholders/tshirts.svg",
    blurb: "Graphic tees and essentials from trending streetwear sellers.",
  },
  {
    slug: "sets",
    name: "Sets",
    group: "apparel",
    image: "/placeholders/sets.svg",
    blurb: "Matching sets for clean haul builds and coordinated fits.",
  },
  {
    slug: "underpants",
    name: "Underpants",
    group: "apparel",
    image: "/placeholders/underpants.svg",
    blurb: "Underwear and basics with sizing notes and QC shots.",
  },
  {
    slug: "hoodies",
    name: "Hoodies",
    group: "apparel",
    image: "/placeholders/hoodies.svg",
    blurb: "Hoodies and sweaters for seasonal streetwear hauls.",
  },
  {
    slug: "jackets",
    name: "Jackets",
    group: "apparel",
    image: "/placeholders/jackets.svg",
    blurb: "Jackets and outerwear with batch comparisons.",
  },
  {
    slug: "jersey",
    name: "Jersey",
    group: "apparel",
    image: "/placeholders/jersey.svg",
    blurb: "Sports jerseys and retro kits with QC support.",
  },
  {
    slug: "accessories",
    name: "Accessories",
    group: "lifestyle",
    image: "/placeholders/accessories.svg",
    blurb: "Bags, belts, jewelry, and everyday carry finds.",
  },
  {
    slug: "pants-shorts",
    name: "Pants/Shorts",
    group: "apparel",
    image: "/placeholders/pants.svg",
    blurb: "Pants, shorts, and seasonal bottoms from trusted links.",
  },
  {
    slug: "headwear",
    name: "Headwear",
    group: "lifestyle",
    image: "/placeholders/headwear.svg",
    blurb: "Caps, beanies, and branded headwear picks.",
  },
  {
    slug: "jeans",
    name: "Jeans",
    group: "apparel",
    image: "/placeholders/jeans.svg",
    blurb: "Denim fits with wash details and QC close-ups.",
  },
  {
    slug: "socks",
    name: "Socks",
    group: "apparel",
    image: "/placeholders/socks.svg",
    blurb: "Socks and small essentials to round out a haul.",
  },
  {
    slug: "glasses",
    name: "Glasses",
    group: "lifestyle",
    image: "/placeholders/glasses.svg",
    blurb: "Sunglasses and frames with visual QC references.",
  },
  {
    slug: "watches",
    name: "Watches",
    group: "lifestyle",
    image: "/placeholders/watches.svg",
    blurb: "Watch finds with dial and bracelet photo checks.",
  },
  {
    slug: "perfume",
    name: "Perfume",
    group: "lifestyle",
    image: "/placeholders/perfume.svg",
    blurb: "Fragrance listings organized for quick browsing.",
  },
  {
    slug: "lego",
    name: "Lego",
    group: "lifestyle",
    image: "/placeholders/lego.svg",
    blurb: "Brick sets and hobby finds outside apparel.",
  },
  {
    slug: "other-stuff",
    name: "Other Stuff",
    group: "lifestyle",
    image: "/placeholders/other.svg",
    blurb: "Gadgets, lifestyle odds-and-ends, and seasonal extras.",
  },
];

export const homeCategoryOrder = [
  "shoes",
  "t-shirts",
  "sets",
  "underpants",
  "hoodies",
  "jackets",
  "jersey",
  "accessories",
  "pants-shorts",
  "headwear",
  "other-stuff",
] as const;

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getCategoriesByGroup(group: Category["group"]): Category[] {
  return categories.filter((c) => c.group === group);
}
