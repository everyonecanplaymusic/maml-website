// topnav.js — single source of truth for the site header (brand + nav).
//
// Each page mounts the header with:
//
//   <div id="site-header" data-base="./"></div>
//   <script src="topnav.js" defer></script>
//
// data-base is the relative prefix from THIS page to the site root
// ("./" for top-level pages, "../../" for repertoire/<slug>/).
// data-active (optional) overrides auto-detection of the current
// nav item — pass the SSOT href, e.g. data-active="repertoire.html".
//
// data-partner (optional) co-brands the header with a partner school's
// logo next to MAML's — key into PARTNERS below, e.g. data-partner="facts".
//
// To add a nav item, append to NAV_ITEMS below. That is the only
// place to edit; all 23 pages pick it up automatically.

(function () {
  const NAV_ITEMS = [
    { href: "index.html#tac",          label: "Tôi Ăn Cơm"  },
    { href: "index.html#mission",      label: "Mission"     },
    { href: "index.html#publications", label: "Publications"},
    { href: "index.html#apps",         label: "Apps"        },
    { href: "books.html",              label: "Books"       },
    { href: "courses.html",            label: "Courses"     },
    { href: "repertoire.html",         label: "Repertoire"  },
    { href: "basics.html",             label: "Basics"      },
    { href: "photos.html",             label: "Photos"      },
    { href: "team.html",               label: "Team"        },
    { href: "index.html#contact",      label: "Contact"     },
  ];

  // Partner schools whose logo sits beside MAML's on their own pages.
  // logo is relative to the site root.
  const PARTNERS = {
    facts: {
      name: "FACTS — Folk Arts-Cultural Treasures Charter School",
      logo: "facts/facts-logo.png",
      href: "https://factschool.org/",
    },
  };

  function autoActive() {
    const path = location.pathname;
    const file = path.split("/").pop() || "index.html";
    if (file === "books.html")      return "books.html";
    if (file === "courses.html")    return "courses.html";
    if (file === "repertoire.html") return "repertoire.html";
    if (file === "basics.html")     return "basics.html";
    if (file === "photos.html")     return "photos.html";
    if (file === "team.html")       return "team.html";
    // /repertoire/<slug>/index.html → highlight repertoire.html
    const parts = path.split("/").filter(Boolean);
    const parent = parts[parts.length - 2];
    if (parent === "repertoire") return "repertoire.html";
    if (parent === "basics")     return "basics.html";
    if (parent === "courses")    return "courses.html";
    if (parent === "books")      return "books.html";
    return ""; // index page: no link highlighted
  }

  // On the index page, same-page anchor links (#tac, #mission…)
  // should be plain fragments so clicks don't trigger a reload.
  function isOnIndex(base) {
    if (base !== "" && base !== "./") return false;
    const file = location.pathname.split("/").pop();
    return !file || file === "index.html";
  }

  function render() {
    const mount = document.getElementById("site-header");
    if (!mount) return;
    const base = mount.dataset.base || "./";
    const active = mount.dataset.active || autoActive();
    const onIndex = isOnIndex(base);

    const header = document.createElement("header");
    header.className = "topbar";

    const brand = document.createElement("a");
    brand.className = "brand";
    brand.href = onIndex ? "#tac" : base + "index.html";
    brand.innerHTML =
      '<img src="' + base + 'maml-logo.png" alt="MAML logo" class="brand-logo" />' +
      '<span class="brand-name">' +
        '<span class="brand-en">Manhattan Academy of Music and Language</span>' +
        '<span class="brand-vi">Học Viện Âm Nhạc &amp; Ngôn Ngữ Manhattan</span>' +
      '</span>';

    const partner = PARTNERS[mount.dataset.partner];
    let brandGroup = brand;
    if (partner) {
      brandGroup = document.createElement("div");
      brandGroup.className = "brand-group";
      const plus = document.createElement("span");
      plus.className = "brand-x";
      plus.setAttribute("aria-hidden", "true");
      plus.textContent = "×";
      const p = document.createElement("a");
      p.className = "brand-partner";
      p.href = partner.href;
      p.target = "_blank";
      p.rel = "noopener";
      p.innerHTML = '<img src="' + base + partner.logo + '" alt="' + partner.name + '" class="brand-partner-logo" />';
      brandGroup.append(brand, plus, p);
    }

    const nav = document.createElement("nav");
    nav.className = "topnav";
    for (const item of NAV_ITEMS) {
      const a = document.createElement("a");
      if (onIndex && item.href.startsWith("index.html#")) {
        a.href = "#" + item.href.split("#")[1];
      } else {
        a.href = base + item.href;
      }
      a.textContent = item.label;
      if (item.href === active) a.classList.add("is-active");
      nav.appendChild(a);
    }

    // Site-wide search (the second IIFE below draws the dialog).
    const find = document.createElement("button");
    find.type = "button";
    find.className = "topnav-search";
    find.title = "Search the whole site · Tìm trên cả trang (Ctrl+K)";
    find.setAttribute("aria-label", "Search · Tìm kiếm");
    find.innerHTML =
      '<svg viewBox="0 0 24 24" aria-hidden="true" width="15" height="15"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M15.5 15.5 21 21" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>' +
      '<span>Search</span>';
    find.addEventListener("click", () => window.MAML_SEARCH && window.MAML_SEARCH.open(base));
    nav.appendChild(find);

    header.appendChild(brandGroup);
    header.appendChild(nav);
    mount.replaceWith(header);

    // Balanced wrap: when the row is narrow enough that nav
    // items wrap to a second line, flex would pack row 1 full
    // and leave row 2 with the overflow (e.g. 7 + 4). Users
    // expect a more even split (6 + 5). We measure, and if
    // wrapping is detected, set max-width on the nav equal to
    // the natural width of ceil(N/2) items + gaps. Flex then
    // breaks right at the midpoint.
    balanceNav(nav);

    // Rebalance on resize. Debounced with rAF so a drag-resize
    // doesn't thrash layout.
    let rafId = 0;
    window.addEventListener("resize", () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => balanceNav(nav));
    });
  }

  function balanceNav(nav) {
    if (!nav) return;
    // Clear any prior max-width so we can measure the natural
    // (unconstrained) wrap state first.
    nav.style.maxWidth = "";

    const links = Array.from(nav.children); // links + the Search button
    if (links.length < 2) return;

    // Wrapping iff first and last items are on different rows.
    if (links[0].offsetTop === links[links.length - 1].offsetTop) {
      return; // single row, nothing to balance
    }

    // Target row 1 = ceil(N/2) items. Measure their total width
    // plus gaps, use that as nav's max-width → flex breaks right
    // after the half-count item.
    const half = Math.ceil(links.length / 2);
    const cs = getComputedStyle(nav);
    const gap = parseFloat(cs.columnGap) || parseFloat(cs.gap) || 0;

    let row1Width = 0;
    for (let i = 0; i < half; i++) {
      row1Width += links[i].offsetWidth;
    }
    row1Width += gap * (half - 1);

    // +4px slack to avoid a sub-pixel shove into a third row.
    nav.style.maxWidth = Math.ceil(row1Width + 4) + "px";
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", render);
  } else {
    render();
  }
})();

// Site-wide search — the Search button in the header (or Ctrl/⌘+K, or
// "/") opens a dialog that searches EVERY public page, including text the
// pages draw from data files, so a visitor finds things without knowing
// which page they are on (Ctrl+F only sees the open page).
//
// The index is search/search-index.json, AUTO-GENERATED by
// search/build-index.mjs (run via `sh stamp.sh`). It is fetched only when
// the dialog first opens, with cache "no-cache" so a rebuilt index is seen
// at once (the browser revalidates; unchanged → a tiny 304).
//
// Matching ignores case and Vietnamese marks ("ly con sao" finds
// "Lý Con Sáo", "dan bau" finds "đàn bầu"); every word typed must appear.
(function () {
  const KIND = {
    page:   "Page · Trang",
    song:   "Song · Bài",
    basics: "Basics",
    course: "Course · Khoá học",
    facts:  "FACTS",
    word:   "Tôi Ăn Cơm",
    photo:  "Photo · Ảnh",
  };
  const MAX = 40;
  let base = "./", records = null, loading = null, dlg, input, list, status, sel = 0;

  // Lowercase, drop Vietnamese marks, đ → d. Keeps the string's length,
  // so a position in the folded text is the same position in the
  // original (used to highlight the match).
  function fold(s) {
    let out = "";
    for (const ch of s) {
      if (ch.length !== 1) { out += ch; continue; }
      let c = ch.normalize("NFD")[0].toLowerCase();
      if (c.length !== 1) c = ch;
      out += c === "đ" ? "d" : c;
    }
    return out;
  }

  function load() {
    if (records) return Promise.resolve(records);
    if (!loading) {
      loading = fetch(base + "search/search-index.json", { cache: "no-cache" })
        .then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })
        .then((j) => (records = j.records.map((r) => ({ ...r, ft: fold(r.t), fx: fold(r.x) }))))
        .catch((e) => { loading = null; throw e; });
    }
    return loading;
  }

  // Each typed word must match at the START of a word ("tun" finds
  // "tuning", "o" finds "Ô" but not the o inside "song").
  const word = (w) => ({
    w, re: new RegExp("(?<![\\p{L}\\p{N}])" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gu"),
  });
  const toWords = (q) => fold(q).split(/\s+/).filter(Boolean).map(word);
  function find(folded, wd, from) {
    wd.re.lastIndex = from || 0;
    const m = wd.re.exec(folded);
    return m ? m.index : -1;
  }

  // raw = what was typed, lowercased: typed WITH marks ("Nhàn"), the
  // exact spelling ranks above look-alikes without them ("nhân").
  function search(words, raw) {
    const phrase = word(words.map((wd) => wd.w).join(" "));
    const hits = [];
    for (const r of records) {
      let score = 0, ok = true;
      for (const wd of words) {
        const inT = find(r.ft, wd) >= 0;
        if (!inT && find(r.fx, wd) < 0) { ok = false; break; }
        score += inT ? 10 : 1;
      }
      if (!ok) continue;
      if (find(r.ft, phrase) >= 0) score += 50;
      else if (find(r.fx, phrase) >= 0) score += 5;
      if (raw !== fold(raw)) {
        if (r.t.toLowerCase().includes(raw)) score += 20;
        else if (r.x.toLowerCase().includes(raw)) score += 3;
      }
      if (r.k === "photo") score -= 3;        // pages before captions
      hits.push({ r, score });
    }
    hits.sort((a, b) => b.score - a.score);
    return hits.map((h) => h.r);
  }

  function el(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  // orig[from, to) with every typed word wrapped in <mark>.
  function marked(orig, folded, words, from, to) {
    const spans = [];
    for (const wd of words) {
      for (let i = find(folded, wd, from); i >= 0 && i < to; i = find(folded, wd, i + wd.w.length))
        spans.push([i, Math.min(i + wd.w.length, to)]);
    }
    spans.sort((a, b) => a[0] - b[0]);
    const frag = document.createDocumentFragment();
    let at = from;
    for (const [a, b] of spans) {
      if (b <= at) continue;
      const s = Math.max(a, at);
      frag.append(orig.slice(at, s), el("mark", null, orig.slice(s, b)));
      at = b;
    }
    frag.append(orig.slice(at, to));
    return frag;
  }

  function snippet(r, words) {
    let i = -1;
    for (const wd of words) { const j = find(r.fx, wd); if (j >= 0 && (i < 0 || j < i)) i = j; }
    if (i < 0) i = 0;
    const from = Math.max(0, i - 60), to = Math.min(r.x.length, i + 140);
    const p = el("span", "site-search-snip");
    if (from > 0) p.append("…");
    p.append(marked(r.x, r.fx, words, from, to));
    if (to < r.x.length) p.append("…");
    return p;
  }

  function render() {
    list.textContent = "";
    if (!records) return;
    const words = toWords(input.value);
    if (!words.length) {
      status.textContent = "Type a word — any page, any song. · Gõ chữ cần tìm, có dấu hay không đều được.";
      return select(0);
    }
    const all = search(words, input.value.trim().replace(/\s+/g, " ").toLowerCase());
    const shown = all.slice(0, MAX);
    status.textContent = all.length
      ? (all.length > MAX ? `${all.length} results, showing the first ${MAX}` : `${all.length} result${all.length > 1 ? "s" : ""}`) +
        ` · ${all.length} kết quả`
      : "Nothing found · Không tìm thấy";
    shown.forEach((r, n) => {
      const a = el("a", "site-search-hit");
      a.href = base + r.u;
      a.id = "site-search-" + n;
      a.setAttribute("role", "option");
      a.append(el("span", "site-search-kind", KIND[r.k] || r.k));
      const t = el("span", "site-search-title");
      t.append(marked(r.t, r.ft, words, 0, r.t.length));
      a.append(t);
      if (r.x) a.append(snippet(r, words));
      a.addEventListener("mousemove", () => { if (sel !== n) select(n); });
      a.addEventListener("click", () => dlg.close());
      const li = el("li");
      li.setAttribute("role", "presentation");
      li.append(a);
      list.append(li);
    });
    select(0);
  }

  function select(n) {
    const items = list.querySelectorAll(".site-search-hit");
    if (!items.length) { input.removeAttribute("aria-activedescendant"); return; }
    sel = (n + items.length) % items.length;
    items.forEach((it, i) => it.classList.toggle("is-sel", i === sel));
    items[sel].scrollIntoView({ block: "nearest" });
    input.setAttribute("aria-activedescendant", items[sel].id);
  }

  function build() {
    dlg = el("dialog", "site-search");
    dlg.setAttribute("aria-label", "Search the site · Tìm trên trang");
    const box = el("div", "site-search-box");
    const row = el("div", "site-search-row");
    input = el("input", "site-search-input");
    input.type = "search";
    input.placeholder = "Search maml.us · Tìm trên maml.us";
    input.autocomplete = "off";
    input.spellcheck = false;
    input.setAttribute("role", "combobox");
    input.setAttribute("aria-controls", "site-search-list");
    input.setAttribute("aria-expanded", "true");
    const close = el("button", "site-search-close", "×");
    close.type = "button";
    close.setAttribute("aria-label", "Close · Đóng");
    close.addEventListener("click", () => dlg.close());
    row.append(input, close);
    status = el("p", "site-search-status");
    status.setAttribute("aria-live", "polite");
    list = el("ol", "site-search-list");
    list.id = "site-search-list";
    list.setAttribute("role", "listbox");
    box.append(row, status, list);
    dlg.append(box);
    // The dialog belongs to the header component: it lives inside the
    // header that render() drew (<header class="topbar">, which replaced the
    // #site-header mount), never loose in <body>. As a modal <dialog> it is
    // drawn in the top layer, so its place in the DOM doesn't change how it
    // looks; it sits outside .topnav, so nav link styles don't reach it.
    // open() is only reached through the header's Search button.
    document.querySelector(".topnav-search").closest(".topbar").append(dlg);

    let t = 0;
    input.addEventListener("input", () => { clearTimeout(t); t = setTimeout(render, 80); });
    input.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") { e.preventDefault(); select(sel + 1); }
      else if (e.key === "ArrowUp") { e.preventDefault(); select(sel - 1); }
      else if (e.key === "Enter") {
        const a = list.querySelectorAll(".site-search-hit")[sel];
        if (a) { e.preventDefault(); dlg.close(); location.href = a.href; }
      }
    });
    // A click on the dimmed backdrop (outside the box) closes.
    dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
  }

  function open(b) {
    if (b) base = b;
    if (!dlg) build();
    if (!dlg.open) dlg.showModal();
    input.focus();
    input.select();
    if (records) return render();
    status.textContent = "Loading… · Đang tải…";
    load().then(render, () => { status.textContent = "Search is not available right now · Chưa tìm được, thử lại sau"; });
  }

  window.MAML_SEARCH = { open };

  document.addEventListener("keydown", (e) => {
    const a = document.activeElement;
    const typing = a && (/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) || a.isContentEditable);
    const k = (e.key || "").toLowerCase();
    if (((e.ctrlKey || e.metaKey) && k === "k") || (k === "/" && !typing && !e.ctrlKey && !e.metaKey && !e.altKey)) {
      const btn = document.querySelector(".topnav-search");
      if (!btn) return;
      e.preventDefault();
      btn.click();
    }
  });

  // A result can point at a part of a page that the page's JS draws after
  // load (facts/#song-…, #glossary). The browser gives up scrolling to a
  // #hash that doesn't exist yet, so watch for it for a few seconds.
  const hash = decodeURIComponent(location.hash.slice(1));
  if (hash && !document.getElementById(hash)) {
    const mo = new MutationObserver(() => {
      const target = document.getElementById(hash);
      if (target) { mo.disconnect(); target.scrollIntoView({ block: "start" }); }
    });
    mo.observe(document.documentElement, { childList: true, subtree: true });
    setTimeout(() => mo.disconnect(), 5000);
  }
})();

// Giấy gió parallax — the paper (painted by body::before) drifts up gently
// as the page scrolls down. Factor is small so it's a breath of movement,
// not a theme-park effect. Clamped so long scroll pages never run the paper
// off the oversized pseudo-element (see top/bottom inset in styles.css).
// Runs everywhere including iOS, because we translate a `position: fixed`
// element instead of relying on `background-attachment: fixed` (which
// Safari mobile silently drops).
(function () {
  const FACTOR = 0.12;   // fraction of scrollY applied as upward drift
  const MAX    = 140;    // px — stays inside the 160px pseudo-element slack
  let ticking = false;

  function update() {
    const y = Math.max(-MAX, -window.scrollY * FACTOR);
    document.body.style.setProperty("--paper-y", y + "px");
    ticking = false;
  }
  function onScroll() {
    if (!ticking) {
      requestAnimationFrame(update);
      ticking = true;
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  update();
})();
