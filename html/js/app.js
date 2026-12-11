(function () {
  const S = window.SITE;
  const base = document.body.dataset.base || ".";
  const PAGE_SIZE = 48;

  function syncProducts() {
    if (window.KF && Array.isArray(KF.products) && KF.products.length) {
      window.PRODUCTS = KF.products;
    }
  }

  function esc(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/"/g, "&quot;");
  }

  function imgSrc(path) {
    return KF && KF.asset ? KF.asset(path) : base + "/" + String(path || "").replace(/^\//, "");
  }

  function media(label, tone, image) {
    if (image) {
      const src = imgSrc(image);
      return `<div class="media media-photo"><img src="${esc(src)}" alt="${esc(label)}" loading="lazy" decoding="async" onerror="window.KF&&KF.imgError&&KF.imgError(this)" /></div>`;
    }
    return `<div class="media" style="background:linear-gradient(145deg,${tone},#0b0b0b)" aria-hidden="true"><span>${esc(label)}</span></div>`;
  }

  function catPageUrl(slug) {
    return `${base}/category.html?slug=${encodeURIComponent(slug)}`;
  }

  function productPageUrl(p) {
    return `${base}/product.html?id=${encodeURIComponent(p.id)}`;
  }

  function catLinks(group) {
    return window.CATEGORIES.filter((c) => c.group === group)
      .map((c) => `<a href="${catPageUrl(c.slug)}">${esc(c.name)}</a>`)
      .join("");
  }

  function mountChrome() {
    const headerHost = document.getElementById("site-header");
    const footerHost = document.getElementById("site-footer");
    if (!headerHost || !footerHost) return;

    const page = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    const navOn = (key) => {
      if (key === "home") return page === "" || page === "index.html" ? " is-on" : "";
      if (key === "shop") return page === "shop.html" || page === "product.html" ? " is-on" : "";
      if (key === "blog") return page === "blog.html" || page === "post.html" ? " is-on" : "";
      if (key === "apparel") return page === "category.html" ? " is-on" : "";
      return "";
    };

    headerHost.innerHTML = `
      <div class="bar"><button type="button" id="bookmark-btn">⚠️ Google rankings fluctuate daily! Bookmark this page (Ctrl+D) or Save it to your mobile Home Screen to keep the 2026 links ready. 🔥</button></div>
      <header class="header">
        <div class="container header-row">
          <button class="menu-btn" id="menu-btn" type="button" aria-label="Open menu"><span></span><span></span><span></span></button>
          <a class="brand" href="${base}/index.html">
            <span class="brand-mark"><img src="${base}/img/logo-k.png" alt="Kakobuy Spreadsheet" width="34" height="44" /></span>
            <span class="brand-copy">
              <strong>Kakobuy Spreadsheet</strong>
              <small>www.kakobuywithqcs.com</small>
            </span>
          </a>
          <nav class="desktop-nav" aria-label="Primary">
            <a class="${navOn("home").trim()}" href="${base}/index.html">Home</a>
            <a class="${navOn("shop").trim()}" href="${base}/shop.html">Shop All</a>
            <div class="dropdown${navOn("apparel")}">
              <span class="nav-drop" tabindex="0">Apparel <span class="chev" aria-hidden="true"></span></span>
              <div class="panel">${catLinks("apparel")}</div>
            </div>
            <div class="dropdown">
              <span class="nav-drop" tabindex="0">Lifestyle <span class="chev" aria-hidden="true"></span></span>
              <div class="panel">${catLinks("lifestyle")}</div>
            </div>
            <a class="${navOn("blog").trim()}" href="${base}/blog.html">Blog</a>
          </nav>
          <button class="search-btn" type="button" id="search-open" aria-label="Search">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
          </button>
        </div>
        <div class="mobile-nav" id="mobile-nav">
          <a href="${base}/index.html">Home</a>
          <a href="${base}/shop.html">Shop All</a>
          <p class="group">Apparel</p>${catLinks("apparel")}
          <p class="group">Lifestyle</p>${catLinks("lifestyle")}
          <a href="${base}/blog.html">Blog</a>
        </div>
      </header>
      <div class="search-backdrop" id="search-backdrop" hidden></div>
      <div class="search-modal" id="search-modal" role="dialog" aria-modal="true" aria-label="Search" hidden>
        <div class="search-shell">
          <div class="search-field">
            <svg class="search-field-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
            <input class="search-input" id="global-search" type="search" placeholder="Search finds, brands, categories…" autocomplete="off" />
            <button type="button" class="search-esc" id="search-esc" aria-label="Close search">Esc</button>
          </div>
          <div class="search-hits" id="search-hits" hidden></div>
          <div class="search-discover" id="search-discover">
            <div class="search-block">
              <p class="search-label">Popular</p>
              <div class="search-popular">
                <button type="button" data-q="Jordan 4">Jordan 4</button>
                <button type="button" data-q="Moncler">Moncler</button>
                <button type="button" data-q="Stone Island">Stone Island</button>
                <button type="button" data-q="Chrome Hearts">Chrome Hearts</button>
                <button type="button" data-q="Corteiz">Corteiz</button>
                <button type="button" data-q="Ralph Lauren">Ralph Lauren</button>
                <button type="button" data-q="Nike Tech">Nike Tech</button>
                <button type="button" data-q="Trapstar">Trapstar</button>
              </div>
            </div>
            <div class="search-block">
              <p class="search-label">Categories</p>
              <div class="search-cats">
                ${window.HOME_CATEGORY_ORDER.slice(0, 8)
                  .map((slug) => {
                    const c = window.CATEGORIES.find((x) => x.slug === slug);
                    return c ? `<a href="${catPageUrl(c.slug)}">${esc(c.name)}</a>` : "";
                  })
                  .join("")}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="bookmark-tip" id="bookmark-tip">
        <button type="button" class="bookmark-tip-close" id="bookmark-close" aria-label="Close">×</button>
        <p><strong>Found something useful?</strong></p>
        <p>Bookmark this page so you can find your way back!</p>
        <button type="button" class="bookmark-tip-cta" id="bookmark-tip-cta">Bookmark This Website</button>
      </div>
      <div class="overlay" id="bookmark-modal">
        <div class="modal">
          <h3>Found something useful?</h3>
          <p>Bookmark this page so you can find your way back.</p>
          <p style="color:var(--muted)">Windows/Linux: Ctrl + D · Mac: ⌘ + D</p>
          <button class="close" type="button" id="bookmark-modal-close">Got it</button>
        </div>
      </div>
      <a class="fab" href="${S.discordUrl || S.supportUrl}" target="_blank" rel="noreferrer" aria-label="Discord Quality Shipping Support">
        <img class="fab-icon" src="${base}/img/discord.webp" alt="Discord" width="28" height="28" />
        <span class="fab-text"><span>Quality</span><span>Shipping</span><span>Support</span></span>
      </a>
    `;

    footerHost.innerHTML = `
      <footer class="footer">
        <div class="container footer-grid">
          <div>
            <h3>Categories</h3>
            <div class="footer-links">
              ${window.CATEGORIES.slice(0, 10)
                .map((c) => `<a href="${catPageUrl(c.slug)}">${esc(c.name)}</a>`)
                .join("")}
            </div>
          </div>
          <div>
            <h3>Browse</h3>
            <div class="footer-links">
              <a href="${base}/index.html">Home</a>
              <a href="${base}/shop.html">Shop All Finds</a>
              <a href="${base}/shop.html">Product Catalog</a>
              <a href="${base}/blog.html">Latest Guides</a>
            </div>
          </div>
          <div>
            <h3>Help & Information</h3>
            <div class="footer-links">
              <a href="${base}/privacy.html">Privacy Policy</a>
              <a href="${base}/terms.html">Terms & Disclaimer</a>
            </div>
          </div>
        </div>
        <div class="container legal">
          <p>${esc(S.brandName)} is an independent product discovery directory. It does not manufacture or sell products, process payments, or provide warehouse/shipping services.</p>
          <p>Not affiliated with, endorsed by, or operated by Kakobuy. Some links may generate commissions.</p>
          <p class="copy">© ${S.year} ${esc(S.brandName)}. All rights reserved. ${esc(S.domain)}</p>
        </div>
      </footer>
    `;

    document.getElementById("menu-btn")?.addEventListener("click", () => {
      document.getElementById("mobile-nav")?.classList.toggle("open");
    });
    document.getElementById("bookmark-btn")?.addEventListener("click", () => {
      document.getElementById("bookmark-modal")?.classList.add("open");
    });
    const closeTip = () => {
      document.getElementById("bookmark-tip")?.classList.add("hidden");
      document.getElementById("bookmark-modal")?.classList.remove("open");
    };
    document.getElementById("bookmark-close")?.addEventListener("click", closeTip);
    document.getElementById("bookmark-modal-close")?.addEventListener("click", closeTip);
    document.getElementById("bookmark-tip-cta")?.addEventListener("click", () => {
      document.getElementById("bookmark-modal")?.classList.add("open");
    });
    bindSearchModal();
  }

  function bindSearchModal() {
    const modal = document.getElementById("search-modal");
    const backdrop = document.getElementById("search-backdrop");
    const input = document.getElementById("global-search");
    const hits = document.getElementById("search-hits");
    const discover = document.getElementById("search-discover");
    if (!modal || !input) return;

    const open = () => {
      syncProducts();
      modal.hidden = false;
      if (backdrop) backdrop.hidden = false;
      modal.classList.add("show");
      backdrop?.classList.add("show");
      document.body.classList.add("search-open");
      setTimeout(() => input.focus(), 10);
      paintSearch();
    };
    const close = () => {
      modal.classList.remove("show");
      backdrop?.classList.remove("show");
      modal.hidden = true;
      if (backdrop) backdrop.hidden = true;
      document.body.classList.remove("search-open");
      input.value = "";
      if (hits) {
        hits.hidden = true;
        hits.innerHTML = "";
      }
      if (discover) discover.hidden = false;
    };

    const paintSearch = () => {
      const q = (input.value || "").trim().toLowerCase();
      if (!q) {
        if (hits) {
          hits.hidden = true;
          hits.innerHTML = "";
        }
        if (discover) discover.hidden = false;
        return;
      }
      if (discover) discover.hidden = true;
      const items = filterByQuery(window.PRODUCTS || [], q).slice(0, 12);
      if (!hits) return;
      hits.hidden = false;
      if (!items.length) {
        hits.innerHTML = `<p>No finds match “${esc(input.value.trim())}”.</p>`;
        return;
      }
      hits.innerHTML = items
        .map((p) => {
          const title = p.title || p.name || "Find";
          const price = p.price != null ? KF.money(p.price) : "";
          const thumb = p.image ? imgSrc(p.image) : "";
          return `<a class="search-hit" href="${productPageUrl(p)}">
            ${thumb ? `<img src="${esc(thumb)}" alt="" loading="lazy" onerror="window.KF&&KF.imgError&&KF.imgError(this)" />` : `<span class="search-hit-ph"></span>`}
            <span class="search-hit-copy"><strong>${esc(title)}</strong><em>${esc(price)}</em></span>
          </a>`;
        })
        .join("");
    };

    document.getElementById("search-open")?.addEventListener("click", open);
    document.getElementById("search-esc")?.addEventListener("click", close);
    backdrop?.addEventListener("click", close);
    input.addEventListener("input", paintSearch);
    input.addEventListener("keydown", (e) => {
      if (e.key === "Escape") close();
      if (e.key === "Enter") {
        e.preventDefault();
        const q = (input.value || "").trim();
        if (!q) return;
        close();
        location.href = `${base}/shop.html?q=${encodeURIComponent(q)}`;
      }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("show")) close();
    });
    document.querySelectorAll("[data-q]").forEach((btn) => {
      btn.addEventListener("click", () => {
        input.value = btn.getAttribute("data-q") || "";
        paintSearch();
        input.focus();
      });
    });
  }

  function starsHtml(rating) {
    const n = Math.max(0, Math.min(5, Number(rating) || 0));
    let html = "";
    for (let i = 1; i <= 5; i++) {
      if (n >= i - 0.25) html += '<span class="star on">★</span>';
      else if (n >= i - 0.75) html += '<span class="star half">★</span>';
      else html += '<span class="star">★</span>';
    }
    return `<span class="stars" aria-label="${n.toFixed(1)} out of 5">${html}</span>`;
  }

  function reviewCount(p) {
    const id = String(p.id || "");
    let h = 0;
    for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0;
    return (h % 17) + 1;
  }

  function skuOf(p) {
    const L = KF.listing(p.sourceUrl || "");
    if (L.id) return L.id.slice(-4);
    const digits = String(p.id || "").replace(/\D/g, "");
    return digits.slice(-4) || "0000";
  }

  function sortProducts(items, mode) {
    const list = items.slice();
    if (mode === "price-asc") list.sort((a, b) => (Number(a.price) || 0) - (Number(b.price) || 0));
    else if (mode === "price-desc") list.sort((a, b) => (Number(b.price) || 0) - (Number(a.price) || 0));
    else if (mode === "rating") list.sort((a, b) => (Number(b.rating) || 0) - (Number(a.rating) || 0));
    else if (mode === "title") list.sort((a, b) => String(a.title || "").localeCompare(String(b.title || "")));
    return list;
  }

  function productCard(p) {
    const title = p.title || p.name || "Find";
    const price = p.price != null ? KF.money(p.price) : p.priceLabel || "";
    const image = p.image || "";
    return `<a class="product-card" href="${productPageUrl(p)}">
      ${media(title, "#111", image)}
      <div class="product-card-meta">
        <h3>${esc(title)}</h3>
        ${starsHtml(p.rating)}
        <p class="price">${esc(price)}</p>
      </div>
    </a>`;
  }

  function filterByQuery(items, q) {
    if (!q) return items;
    return items.filter((p) => {
      const hay = `${p.title || ""} ${p.collection || ""} ${p.category || ""} ${p.seller || ""}`.toLowerCase();
      return hay.includes(q);
    });
  }

  function filterByCategory(items, category) {
    if (!category) return items;
    const slug = category.catalogSlug || category.slug;
    return items.filter((p) => String(p.category || "") === slug);
  }

  function renderPagedGrid(grid, items, moreBtn, countEl) {
    let shown = 0;
    const paint = () => {
      const slice = items.slice(0, shown + PAGE_SIZE);
      shown = slice.length;
      grid.innerHTML = slice.length
        ? slice.map(productCard).join("")
        : `<p style="text-align:center;color:var(--muted)">No products match your search.</p>`;
      if (moreBtn) {
        moreBtn.hidden = shown >= items.length;
        moreBtn.textContent = `Load more (${shown}/${items.length})`;
      }
      if (countEl) {
        countEl.textContent = items.length
          ? `Showing 1–${shown} of ${items.length.toLocaleString()} results`
          : "No results";
      }
    };
    moreBtn?.addEventListener("click", paint);
    paint();
  }

  function renderHome() {
    const host = document.getElementById("home-categories");
    if (host) {
      const cards = window.HOME_CATEGORY_ORDER.map((slug) => {
        const c = window.CATEGORIES.find((x) => x.slug === slug);
        if (!c) return "";
        return `<a class="cat-card" href="${catPageUrl(c.slug)}">${media(c.name, c.tone, c.image)}<span class="cat-name">${esc(c.name)}</span></a>`;
      }).join("");
      host.innerHTML =
        cards +
        `<a class="cat-card" href="${base}/shop.html">${media("ALL PRODUCT", "#e11d2e", window.ALL_PRODUCT_IMAGE)}<span class="cat-name">ALL PRODUCT</span></a>`;
    }

    const faq = document.getElementById("home-faqs");
    if (faq) {
      faq.innerHTML = window.FAQS.map(
        (f) => `<details class="faq-item"><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`,
      ).join("");
    }

    const posts = document.getElementById("home-posts");
    if (posts) {
      posts.innerHTML = window.POSTS.map(
        (p) => `<li><a href="${base}/post.html?slug=${p.slug}"><span>${esc(p.title)}</span><time>${esc(p.date)}</time></a></li>`,
      ).join("");
    }

    document.querySelectorAll("[data-site]").forEach((el) => {
      const key = el.getAttribute("data-site");
      if (key && S[key] != null) el.textContent = S[key];
    });
    document.querySelectorAll("a[data-invite]").forEach((a) => {
      a.href = S.inviteUrl;
    });

    const heroCta = document.querySelector(".hero .cta");
    if (heroCta && /kakobuyhunt\.com/i.test(heroCta.getAttribute("href") || "")) {
      heroCta.setAttribute("href", `${base}/shop.html`);
      heroCta.removeAttribute("target");
      heroCta.removeAttribute("rel");
    }
  }

  function renderShop() {
    const grid = document.getElementById("shop-grid");
    const input = document.getElementById("shop-search");
    if (!grid) return;
    syncProducts();

    const initialQ = new URLSearchParams(location.search).get("q") || "";
    if (input && initialQ) input.value = initialQ;

    let toolbar = document.getElementById("shop-toolbar");
    if (!toolbar) {
      toolbar = document.createElement("div");
      toolbar.id = "shop-toolbar";
      toolbar.className = "shop-toolbar";
      toolbar.innerHTML = `
        <p class="shop-count" id="shop-count"></p>
        <label class="shop-sort">
          <span class="sr-only">Sort</span>
          <select id="shop-sort">
            <option value="default">Default sorting</option>
            <option value="rating">Sort by rating</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
            <option value="title">Sort by name</option>
          </select>
        </label>
      `;
      grid.parentElement?.insertBefore(toolbar, grid);
    }

    let moreBtn = document.getElementById("shop-more");
    if (!moreBtn) {
      moreBtn = document.createElement("button");
      moreBtn.type = "button";
      moreBtn.id = "shop-more";
      moreBtn.className = "cta";
      moreBtn.style.display = "block";
      moreBtn.style.margin = "1.5rem auto 0";
      grid.parentElement?.appendChild(moreBtn);
    }

    const paint = () => {
      const q = (input?.value || "").trim().toLowerCase();
      const mode = document.getElementById("shop-sort")?.value || "default";
      const items = sortProducts(filterByQuery(window.PRODUCTS, q), mode);
      moreBtn.replaceWith(moreBtn.cloneNode(true));
      moreBtn = document.getElementById("shop-more");
      renderPagedGrid(grid, items, moreBtn, document.getElementById("shop-count"));
    };

    input?.addEventListener("input", paint);
    document.getElementById("shop-sort")?.addEventListener("change", paint);
    document.getElementById("shop-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      paint();
    });
    paint();
  }

  function renderCategory() {
    const host = document.getElementById("category-page");
    if (!host) return;
    syncProducts();
    const slug = new URLSearchParams(location.search).get("slug");
    const category = window.CATEGORIES.find((c) => c.slug === slug);
    if (!category) {
      host.innerHTML = `<h1 class="sectionTitle">Category not found</h1><p class="sectionLead"><a href="${base}/index.html">Back home</a></p>`;
      return;
    }
    const items = filterByCategory(window.PRODUCTS, category);
    document.title = `${category.name} | Kakobuy Spreadsheet`;
    host.innerHTML = `
      <h1 class="sectionTitle">${esc(category.name)}</h1>
      <p class="sectionLead">${esc(category.blurb)}</p>
      <p class="sectionLead">${items.length.toLocaleString()} finds in this category.</p>
      <div class="product-grid" id="category-grid"></div>
      <button type="button" class="cta" id="category-more" style="display:block;margin:1.5rem auto 0"></button>
    `;
    renderPagedGrid(
      document.getElementById("category-grid"),
      items,
      document.getElementById("category-more"),
    );
  }

  function renderProduct() {
    const host = document.getElementById("product-page");
    if (!host) return;
    syncProducts();
    const id = new URLSearchParams(location.search).get("id");
    const idx = window.PRODUCTS.findIndex((p) => String(p.id) === String(id));
    const product = idx >= 0 ? window.PRODUCTS[idx] : null;
    if (!product) {
      host.innerHTML = `<h1 class="sectionTitle">Product not found</h1><p class="sectionLead"><a href="${base}/shop.html">Back to shop</a></p>`;
      return;
    }
    const title = product.title || "Find";
    const buy = KF.agentUrl("kakobuy", product.sourceUrl);
    const gallery = (product.gallery && product.gallery.length ? product.gallery : [product.image]).filter(Boolean);
    const category = window.CATEGORIES.find((c) => c.slug === product.category || c.catalogSlug === product.category);
    const catName = category?.name || product.category || "Shop";
    const catSlug = category?.slug || product.category || "";
    const prev = window.PRODUCTS[(idx - 1 + window.PRODUCTS.length) % window.PRODUCTS.length];
    const next = window.PRODUCTS[(idx + 1) % window.PRODUCTS.length];
    const reviews = reviewCount(product);
    const sheet = S.sheetUrl || "#";
    document.title = `${title} | Kakobuy Spreadsheet`;

    host.innerHTML = `
      <div class="pdp-bar">
        <nav class="pdp-crumbs" aria-label="Breadcrumb">
          <a href="${base}/index.html">Home</a><span>/</span>
          <a href="${base}/shop.html">shop</a><span>/</span>
          <a href="${base}/category.html?slug=${encodeURIComponent(catSlug)}">${esc(catName)}</a><span>/</span>
          <span>${esc(title)}</span>
        </nav>
        <div class="pdp-switch">
          <a href="${productPageUrl(prev)}"><span aria-hidden="true">‹</span> PREVIOUS</a>
          <span class="pdp-switch-sep">|</span>
          <a href="${productPageUrl(next)}">NEXT <span class="pdp-next-circle" aria-hidden="true">›</span></a>
        </div>
      </div>
      <div class="product-detail">
        <div class="pdp-gallery" id="pdp-gallery">
          <div class="pdp-thumbs" id="pdp-thumbs" role="tablist" aria-label="Product photos"></div>
          <div class="pdp-stage">
            <button type="button" class="pdp-arrow pdp-prev" id="pdp-prev" aria-label="Previous photo">‹</button>
            <div class="pdp-main">
              <img id="pdp-main-img" src="${esc(imgSrc(gallery[0]))}" alt="${esc(title)}" decoding="async" onerror="window.KF&&KF.imgError&&KF.imgError(this)" />
            </div>
            <button type="button" class="pdp-arrow pdp-next" id="pdp-next" aria-label="Next photo">›</button>
            <button type="button" class="pdp-expand" id="pdp-expand" aria-label="Expand image">⤢</button>
          </div>
        </div>
        <div class="product-info">
          <h1 class="pdp-title">${esc(title)}</h1>
          <p class="pdp-price">${esc(KF.money(product.price))}</p>
          <div class="pdp-rating">
            ${starsHtml(product.rating)}
            <a href="#reviews">(${reviews} customer review${reviews === 1 ? "" : "s"})</a>
          </div>
          <a class="pdp-buy" href="${esc(buy)}" target="_blank" rel="noreferrer">BUY PRODUCT</a>
          <div class="pdp-sheet">
            <div class="pdp-sheet-head">
              <span class="pdp-sheet-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="22" height="22"><path fill="#0F9D58" d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6z"/><path fill="#87CEAC" d="M14 2v6h6"/><path fill="#fff" d="M7 12h10v1.5H7zm0 3h10V18H7z"/></svg>
              </span>
              <strong>Original Google Spreadsheets</strong>
            </div>
            <p>Prefer the classic view? Access our source data directly via Google Sheets below.</p>
            <a class="pdp-sheet-link" href="${esc(sheet)}" target="_blank" rel="noreferrer"><span aria-hidden="true">🔥</span> Kakobuy Spreadsheet</a>
          </div>
          <p class="pdp-meta">SKU: ${esc(skuOf(product))}<br />Category: ${esc(catName)}</p>
        </div>
      </div>
      <div class="pdp-lightbox" id="pdp-lightbox" hidden>
        <button type="button" class="pdp-lightbox-close" id="pdp-lightbox-close" aria-label="Close">×</button>
        <img id="pdp-lightbox-img" alt="" />
      </div>
    `;

    let photo = 0;
    const mainImg = document.getElementById("pdp-main-img");
    const thumbs = document.getElementById("pdp-thumbs");
    const prevBtn = document.getElementById("pdp-prev");
    const nextBtn = document.getElementById("pdp-next");
    const expandBtn = document.getElementById("pdp-expand");
    const lightbox = document.getElementById("pdp-lightbox");
    const lightboxImg = document.getElementById("pdp-lightbox-img");

    const paintGallery = () => {
      if (mainImg) mainImg.src = imgSrc(gallery[photo]);
      if (thumbs) {
        thumbs.innerHTML = gallery
          .map(
            (g, i) =>
              `<button type="button" class="pdp-thumb${i === photo ? " is-on" : ""}" data-i="${i}" aria-label="Photo ${i + 1}">
                <img src="${esc(imgSrc(g))}" alt="" loading="lazy" onerror="window.KF&&KF.imgError&&KF.imgError(this)" />
              </button>`,
          )
          .join("");
      }
      const multi = gallery.length > 1;
      prevBtn?.classList.toggle("is-hidden", !multi);
      nextBtn?.classList.toggle("is-hidden", !multi);
    };

    thumbs?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-i]");
      if (!btn) return;
      photo = Number(btn.getAttribute("data-i")) || 0;
      paintGallery();
    });
    prevBtn?.addEventListener("click", () => {
      photo = (photo - 1 + gallery.length) % gallery.length;
      paintGallery();
    });
    nextBtn?.addEventListener("click", () => {
      photo = (photo + 1) % gallery.length;
      paintGallery();
    });
    expandBtn?.addEventListener("click", () => {
      if (!lightbox || !lightboxImg) return;
      lightboxImg.src = imgSrc(gallery[photo]);
      lightboxImg.alt = title;
      lightbox.hidden = false;
    });
    document.getElementById("pdp-lightbox-close")?.addEventListener("click", () => {
      if (lightbox) lightbox.hidden = true;
    });
    lightbox?.addEventListener("click", (e) => {
      if (e.target === lightbox) lightbox.hidden = true;
    });
    paintGallery();
  }

  function renderShopPage() {
    // legacy redirect host — convert into local shop UI if present
    const host = document.getElementById("shop-redirect");
    if (!host) return;
    host.innerHTML = `
      <h1 class="sectionTitle">Shop All Finds</h1>
      <p class="sectionLead">Browse the local product library with photos and QC flags.</p>
      <form class="shop-search" id="shop-form" style="display:flex;gap:0.75rem;justify-content:center;margin:0 0 1.25rem;flex-wrap:wrap">
        <input id="shop-search" type="search" placeholder="Search finds, brands…" style="min-width:min(420px,100%);padding:0.75rem 1rem;border:1px solid var(--line);border-radius:999px" />
        <button class="cta" type="submit">Search</button>
      </form>
      <div class="product-grid" id="shop-grid"></div>
    `;
    renderShop();
  }

  function renderBlog() {
    const host = document.getElementById("blog-list");
    if (!host) return;
    host.innerHTML = window.POSTS.map(
      (p) => `<li><a href="${base}/post.html?slug=${p.slug}"><span>${esc(p.title)}</span><time>${esc(p.date)}</time></a></li>`,
    ).join("");
  }

  function renderPost() {
    const host = document.getElementById("post-page");
    if (!host) return;
    const slug = new URLSearchParams(location.search).get("slug");
    const post = window.POSTS.find((p) => p.slug === slug);
    if (!post) {
      host.innerHTML = `<h1>Post not found</h1><p><a href="${base}/blog.html">Back to blog</a></p>`;
      return;
    }
    document.title = `${post.title} | Kakobuy Spreadsheet`;
    host.innerHTML = `
      <a class="crumb" href="${base}/blog.html">← All guides</a>
      <time style="display:block;margin-top:1rem;color:var(--muted)">${esc(post.date)}</time>
      <h1 style="margin:0.5rem 0 0.75rem;font-size:clamp(1.6rem,4vw,2.3rem)">${esc(post.title)}</h1>
      <p style="color:var(--muted);font-size:1.05rem">${esc(post.excerpt)}</p>
      <p>${esc(post.body)}</p>
    `;
  }

  syncProducts();
  mountChrome();
  renderHome();
  renderShopPage();
  renderShop();
  renderCategory();
  renderProduct();
  renderBlog();
  renderPost();
})();
