window.SITE = {
  brandName: "Kakobuy Spreadsheet with QCS",
  brandShort: "Kakobuy Spreadsheet",
  domain: "www.kakobuywithqcs.com",
  promoCode: "QCSCARE",
  inviteCode: "9v88f",
  inviteUrl: "https://ikako.vip/r/9v88f",
  sheetUrl: "https://docs.google.com/spreadsheets/d/1ouCVXknU6RYgA1bhcB0g3cPV3yr0a210C4q7IWd1DOc/edit?gid=1593055287#gid=1593055287",
  supportUrl: "https://discord.gg/7DRMaMAADv",
  discordUrl: "https://discord.gg/7DRMaMAADv",
  catalogUrl: "./shop.html",
  catalogFindsUrl: "./shop.html",
  itemCountLabel: "7,000+",
  exploreCountLabel: "7,000+",
  year: 2026,
};

window.KF = window.KF || {};
KF.invite = {
  kakobuy: "9v88f",
  oopbuy: "R28A1X6T7",
  hipobuy: "Y0WGBFNCB",
  usfans: "9v88f",
};
KF.productImgCdn = "https://fastly.jsdelivr.net/gh/qjy0126/kakobuyqcsheets@main/";
KF.productImgCdnFallbacks = [
  "https://fastly.jsdelivr.net/gh/qjy0126/kakobuyqcsheets@main/",
  "https://cdn.jsdelivr.net/gh/qjy0126/kakobuyqcsheets@main/",
  "https://gcore.jsdelivr.net/gh/qjy0126/kakobuyqcsheets@main/",
  "https://raw.githubusercontent.com/qjy0126/kakobuyqcsheets/main/",
];
KF.useRemoteProducts = !/^(localhost|127\.0\.0\.1)$/i.test(location.hostname);

KF.asset = function (path) {
  const s = String(path || "");
  if (!s || /^https?:\/\//i.test(s)) return s;
  const clean = s.replace(/^\.\//, "").replace(/^\//, "");
  const base = (document.body && document.body.dataset.base) || ".";
  if (KF.useRemoteProducts && /^img\/products\//i.test(clean)) {
    return KF.productImgCdn + clean;
  }
  return base + "/" + clean;
};

KF.imgError = function (img) {
  if (!img) return;
  const raw = img.getAttribute("src") || img.currentSrc || "";
  const m = raw.match(/img\/products\/[^?#]+/i);
  if (!m) {
    img.onerror = null;
    return;
  }
  const hosts = KF.productImgCdnFallbacks || [];
  let i = Number(img.dataset.cdnTry || 0);
  while (i < hosts.length && raw.startsWith(hosts[i])) i += 1;
  if (i >= hosts.length) {
    img.onerror = null;
    return;
  }
  img.dataset.cdnTry = String(i + 1);
  img.src = hosts[i] + m[0];
};

KF.money = function (n) {
  return "$" + Number(n || 0).toFixed(2);
};

KF.listing = function (sourceUrl) {
  const url = String(sourceUrl || "");
  const weidian = url.match(/itemID=(\d+)/i);
  if (weidian || /weidian\.com/i.test(url)) {
    const id = weidian ? weidian[1] : "";
    const raw = id ? "https://weidian.com/item.html?itemID=" + id : url;
    return { id: id, channel: "weidian", path: "weidian", url: raw };
  }
  const tb = url.match(/[?&]id=(\d+)/i);
  if (/taobao\.com|tmall\.com/i.test(url)) {
    return { id: tb ? tb[1] : "", channel: "taobao", path: "taobao", url: url };
  }
  const ali = url.match(/offer\/(\d+)/i);
  if (/1688\.com/i.test(url)) {
    return { id: ali ? ali[1] : "", channel: "1688", path: "1688", url: url };
  }
  return { id: "", channel: "weidian", path: "weidian", url: url };
};

KF.agentUrl = function (agentId, sourceUrl) {
  const L = KF.listing(sourceUrl);
  const enc = encodeURIComponent(L.url);
  if (agentId === "kakobuy") {
    if (L.channel === "weidian" && L.id) {
      return (
        "https://item2.kakobuy.com/item/details?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D" +
        L.id +
        "&affcode=" +
        KF.invite.kakobuy
      );
    }
    return "https://item2.kakobuy.com/item/details?url=" + enc + "&affcode=" + KF.invite.kakobuy;
  }
  if (agentId === "oopbuy") {
    return (
      "https://oopbuy.com/goods/details?channel=" +
      L.channel +
      "&id=" +
      L.id +
      "&inviteCode=" +
      KF.invite.oopbuy
    );
  }
  if (agentId === "hipobuy") {
    return (
      "https://hipobuy.com/product/" +
      L.path +
      "/" +
      L.id +
      "?source=SEARCH_LIST&keyword=" +
      enc +
      "&inviteCode=" +
      KF.invite.hipobuy
    );
  }
  if (agentId === "usfans") {
    return "https://www.usfans.com/product?url=" + enc + (L.id ? "&id=" + L.id : "");
  }
  return L.url;
};

KF.kakobuyUrl = function (sourceUrl) {
  return KF.agentUrl("kakobuy", sourceUrl);
};

window.CATEGORIES = [
  {
    slug: "shoes",
    name: "Shoes",
    group: "apparel",
    catalogSlug: "shoes",
    tone: "#1f2937",
    image: "img/products/7918494887.webp",
    blurb: "Sneakers and shoes with USD prices and QC previews.",
  },
  {
    slug: "t-shirts",
    name: "T-Shirts",
    group: "apparel",
    catalogSlug: "t-shirts",
    tone: "#9f1239",
    image: "img/products/7918360653.webp",
    blurb: "Graphic tees and essentials.",
  },
  {
    slug: "sets",
    name: "Sets",
    group: "apparel",
    catalogSlug: "sets",
    tone: "#1e3a8a",
    image: "img/products/7920109953.webp",
    blurb: "Tracksuits and matching sets.",
  },
  {
    slug: "underpants",
    name: "Underpants",
    group: "apparel",
    catalogSlug: "underwear",
    tone: "#44403c",
    image: "img/products/7725947143.webp",
    blurb: "Basics and extras.",
  },
  {
    slug: "hoodies",
    name: "Hoodies",
    group: "apparel",
    catalogSlug: "hoodies",
    tone: "#1c1917",
    image: "img/products/7918680061.webp",
    blurb: "Hoodies and sweaters.",
  },
  {
    slug: "jackets",
    name: "Jackets",
    group: "apparel",
    catalogSlug: "jackets",
    tone: "#365314",
    image: "img/products/7921556062.webp",
    blurb: "Jackets and vests.",
  },
  {
    slug: "jersey",
    name: "Jersey",
    group: "apparel",
    catalogSlug: "jersey",
    tone: "#14532d",
    image: "img/products/7725949191.webp",
    blurb: "Jerseys and kits.",
  },
  {
    slug: "pants-shorts",
    name: "Pants/Shorts",
    group: "apparel",
    catalogSlug: "pants",
    tone: "#78350f",
    image: "img/products/7923045672.webp",
    blurb: "Pants finds (shorts also available).",
  },
  {
    slug: "jeans",
    name: "Jeans",
    group: "apparel",
    catalogSlug: "pants",
    tone: "#1e3a5f",
    image: "img/products/7923045672.webp",
    blurb: "Denim and pants finds.",
  },
  {
    slug: "socks",
    name: "Socks",
    group: "apparel",
    catalogSlug: "other",
    tone: "#334155",
    image: "img/products/7918069753.webp",
    blurb: "Small essentials.",
  },
  {
    slug: "accessories",
    name: "Accessories",
    group: "lifestyle",
    catalogSlug: "accessories",
    tone: "#7c2d12",
    image: "img/products/7919992103.webp",
    blurb: "Accessories and everyday carry.",
  },
  {
    slug: "headwear",
    name: "Headwear",
    group: "lifestyle",
    catalogSlug: "headwear",
    tone: "#0f172a",
    image: "img/products/7922280206.webp",
    blurb: "Caps and headwear.",
  },
  {
    slug: "bags",
    name: "Bags",
    group: "lifestyle",
    catalogSlug: "accessories",
    tone: "#7c2d12",
    image: "img/products/7919992103.webp",
    blurb: "Bags and packs (under Accessories in catalog).",
  },
  {
    slug: "shorts",
    name: "Shorts",
    group: "apparel",
    catalogSlug: "pants",
    tone: "#1e40af",
    image: "img/products/7923045672.webp",
    blurb: "Shorts and bottoms from the pants lane.",
  },
  {
    slug: "glasses",
    name: "Glasses",
    group: "lifestyle",
    catalogSlug: "glasses",
    tone: "#27272a",
    image: "img/products/7919992103.webp",
    blurb: "Eyewear finds.",
  },
  {
    slug: "watches",
    name: "Watches",
    group: "lifestyle",
    catalogSlug: "watches",
    tone: "#0c4a6e",
    image: "img/products/7921064186.webp",
    blurb: "Watch finds.",
  },
  {
    slug: "perfume",
    name: "Perfume",
    group: "lifestyle",
    catalogSlug: "perfume",
    tone: "#4c1d95",
    image: "img/products/7918069753.webp",
    blurb: "Fragrance finds.",
  },
  {
    slug: "lego",
    name: "Lego",
    group: "lifestyle",
    catalogSlug: "bricks",
    tone: "#b91c1c",
    image: "img/products/7918069753.webp",
    blurb: "Hobby finds.",
  },
  {
    slug: "other-stuff",
    name: "Other Stuff",
    group: "lifestyle",
    catalogSlug: "other",
    tone: "#155e75",
    image: "img/products/7918069753.webp",
    blurb: "Lifestyle extras.",
  },
];

window.HOME_CATEGORY_ORDER = [
  "shoes",
  "jackets",
  "hoodies",
  "t-shirts",
  "sets",
  "pants-shorts",
  "shorts",
  "headwear",
  "bags",
  "accessories",
  "other-stuff",
];

window.ALL_PRODUCT_IMAGE = "img/products/7769821047.webp";

window.PRODUCTS = [];

window.FAQS = [
  {
    q: "What is the Kakobuy Spreadsheet website?",
    a: "A curated shopping directory that turns spreadsheet links into a faster visual browsing experience with QC photo previews.",
  },
  {
    q: "What is the relationship between this website and Kakobuy?",
    a: "This site is an independent discovery directory. Kakobuy handles purchasing, warehouse, QC, consolidation, and shipping.",
  },
  {
    q: "Are QC photos available?",
    a: "Many listings include QC photo previews so you can review materials, stitching, logos, and sizing before shipping.",
  },
  {
    q: "How do new users get coupons?",
    a: "Register with our invite link, then use the promo code shown on the homepage care package block.",
  },
  {
    q: "Is the website mobile-friendly?",
    a: "Yes. The layout is optimized for phones and tablets.",
  },
  {
    q: "How long does delivery usually take?",
    a: "Most international shipments arrive within 7–20 days after dispatch, depending on line and customs.",
  },
];

window.POSTS = [
  {
    slug: "express-shipping-worth-it",
    title: "Speed vs. Wallet: Is Express Shipping Actually Worth the Extra Cash?",
    date: "2026-12-09",
    excerpt: "When faster lines pay off for light parcels versus heavy hauls.",
    body: "Express shipping can feel expensive until a deadline forces the decision. For light parcels under 1kg headed to major hubs, the uplift is often modest. For heavy hauls, compare volumetric weight first.",
  },
  {
    slug: "interface-ux-deep-dive",
    title: "Is the Kakobuy Interface Actually Built for Humans? A UX Deep Dive",
    date: "2026-12-07",
    excerpt: "Where beginners usually get stuck and how to stay organized.",
    body: "Most friction appears when buyers jump between product pages, warehouse photos, and shipping estimators. Keep finds organized here before checkout.",
  },
  {
    slug: "vacuum-sealing-haul",
    title: "Why Vacuum Sealing Changed My Haul Forever",
    date: "2026-12-07",
    excerpt: "How vacuum sealing cut volumetric weight on soft goods.",
    body: "Vacuum sealing works best on hoodies, tees, and soft accessories. Avoid crushing structured sneakers or fragile hardware.",
  },
  {
    slug: "qc-checklist-beginners",
    title: "QC Checklist for Beginners: Never Ship Blind Again",
    date: "2026-12-03",
    excerpt: "A simple inspection list covering logos, stitching, and sizing.",
    body: "Open every QC album before submitting. Check logos, stitching, size tags, and color under warehouse lighting.",
  },
];
