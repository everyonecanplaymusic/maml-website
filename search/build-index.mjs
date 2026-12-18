// search/build-index.mjs — builds search/search-index.json, the list of
// everything the site-wide search box (topnav.js) can find.
//
//   node search/build-index.mjs           rewrite search-index.json
//   node search/build-index.mjs --check   exit 1 if it is stale
//
// stamp.sh runs this (and `--check` from the pre-commit hook), so the
// index is rebuilt whenever stamps are. Never edit the JSON by hand.
//
// Why a built index: most of the site's text lives in data files
// (repertoire-data.js, basics-data.js, facts/facts-data.js, …) and is
// drawn by JS, so neither Ctrl+F on another page nor a plain HTML
// crawl can see it. Each SOURCE below reads one part of the site and
// returns records:
//
//   { k: kind, t: title, u: url from the site root, x: searchable text }
//
// PUBLIC CONTENT ONLY. Never index the gated course pages
// (courses-students / courses-teacher), their video ids or code
// hashes, the photo tools (photos-describe/rename/viewer), archive/,
// or anything about students. To index a new part of the site, add
// one entry to SOURCES — nothing else changes.

import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "search", "search-index.json");
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");

// Run browser data files (window.X = …) in a sandbox and return `window`.
function loadWindow(files) {
  const ctx = { console };
  ctx.window = ctx;
  vm.createContext(ctx);
  for (const f of files) vm.runInContext(read(f), ctx, { filename: f });
  return ctx;
}

// ---- text helpers ----------------------------------------------------
const ENT = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ",
  rsquo: "’", lsquo: "‘", rdquo: "”", ldquo: "“", mdash: "—", ndash: "–",
  hellip: "…", middot: "·", times: "×", copy: "©" };
const decode = (s) => s
  .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
  .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d))
  .replace(/&([a-z]+);/gi, (m, n) => ENT[n.toLowerCase()] ?? m);
const squash = (s) => s.replace(/\s+/g, " ").trim();
const stripTags = (html) => squash(decode(html.replace(/<[^>]+>/g, " ")));
const stripMd = (md) => squash(md
  .replace(/<!--[\s\S]*?-->/g, " ")
  .replace(/^\|.*\|$/gm, " ")                 // tables (dates, video ids)
  .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")    // [text](url) → text
  .replace(/[#*_`>]+/g, " "));
const join = (...parts) => squash(parts.flat(Infinity).filter(Boolean).join(" · "));

// Every string inside a data block, minus file names, ids and keys.
const SKIP_KEYS = new Set(["type", "kind", "src", "file", "id", "key", "video",
  "youtube", "playlist", "origin", "thumbnail", "width", "height", "href", "url", "videos", "also", "pattern"]);
function strings(v, out = []) {
  if (typeof v === "string") out.push(stripTags(v));
  else if (Array.isArray(v)) v.forEach((x) => strings(x, out));
  else if (v && typeof v === "object")
    for (const [k, x] of Object.entries(v)) if (!SKIP_KEYS.has(k)) strings(x, out);
  return out;
}

// ---- static HTML pages: one record per <h2> section ------------------
// The record links to the nearest id="…" on a <section>/<article> above
// the heading (index.html#publications), else to the page itself.
function htmlSections(file) {
  let html = read(file)
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<(script|style|template|svg|noscript)\b[\s\S]*?<\/\1>/gi, " ");
  const pageTitle = stripTags((html.match(/<title>([\s\S]*?)<\/title>/i) || [, file])[1]);
  html = (html.match(/<body[\s\S]*<\/body>/i) || [html])[0];
  const parts = html.split(/(?=<h[12][\s>])/i);
  const recs = [];
  let anchor = "";
  for (const part of parts) {
    const head = part.match(/^<h[12][^>]*>([\s\S]*?)<\/h[12]>/i);
    // Spans inside a heading are EN / VI halves → "Apps · Ứng dụng".
    const title = head
      ? squash([...head[1].matchAll(/<span[^>]*>([\s\S]*?)<\/span>/gi)].map((m) => stripTags(m[1])).join(" · ")) || stripTags(head[1])
      : pageTitle;
    const text = stripTags(head ? part.slice(head[0].length) : part);
    if (text.length > 20) recs.push({ k: "page", t: title, u: file + (anchor ? "#" + anchor : ""), x: text });
    const ids = [...part.matchAll(/<(?:section|article)\b[^>]*\bid="([^"]+)"/gi)];
    if (ids.length) anchor = ids[ids.length - 1][1];
  }
  return recs;
}

// ---- sources -----------------------------------------------------------
const SOURCES = {
  pages() {
    return ["index.html", "books.html", "team.html"].flatMap(htmlSections)
      // the hero holds the Tôi Ăn Cơm cards — indexed by `tac` instead
      .filter((r) => !r.u.endsWith("#tac") && r.u !== "index.html");
  },

  tac() {
    const w = loadWindow([...fs.readdirSync(path.join(ROOT, "data")).sort().map((f) => "data/" + f), "modules.js"]);
    return (w.MODULES || []).map((m) => ({
      k: "word",
      t: `Tôi Ăn Cơm — ${m.target}`,
      u: "index.html#tac",
      x: join(m.role && [m.role.en, m.role.vi], (m.bank || []).map((b) => [b.word, b.en, b.vi])),
    }));
  },

  repertoire() {
    const w = loadWindow(["repertoire-data.js"]);
    return w.REPERTOIRE.map((p) => ({
      k: "song",
      t: `${p.vi} — ${p.en}`,
      u: `repertoire/${p.slug}/`,
      x: join(p.region && [p.region.en, p.region.vi], strings(p.blurb), strings(p.terms),
              p.overview && strings(p.overview.caption), strings(p.levels)),
    }));
  },

  basics() {
    const w = loadWindow(["basics-data.js"]);
    return w.BASICS.map((b) => ({
      k: "basics",
      t: `${b.en} — ${b.vi}`,
      u: `basics/${b.slug}/`,
      x: join(b.region && [b.region.en, b.region.vi], strings(b.blurb), strings(b.blocks)),
    }));
  },

  courses() {
    const w = loadWindow(["courses-data.js"]);
    return w.COURSES.map((c) => ({
      k: "course",
      t: `${c.kind.en} — ${c.season.en}`,
      u: `courses.html?id=${c.id}`,
      // meta = public info rows; md = blurb + session notes (tables dropped).
      // NOT studentHash / teacherHash / video ids.
      x: join(c.kind.vi, c.season.vi, c.partner, strings(c.meta), stripMd(read(c.md))),
    }));
  },

  facts() {
    const F = loadWindow(["facts/facts-data.js"]).FACTS;
    // Where a section lives is DATA (F.tabs): the tab whose sections `show`
    // it, at that section's anchor — so moving a section moves its results.
    const tabOf = (show) => {
      const t = F.tabs.find((x) => (x.sections || []).some((sec) => sec.show === show));
      if (!t) throw new Error(`facts: no tab shows "${show}"`);
      return { href: "facts/" + t.href, anchor: t.sections.find((sec) => sec.show === show).anchor };
    };
    const mats = new Map(F.materials.map((m) => [m.id, m]));
    const matTitles = (ids) => (ids || []).map((id) => mats.get(id)?.title).filter(Boolean);
    const inGuide = new Set();
    const recs = F.guides.map((g) => {
      // same block → material ids rule as BLOCK_REFS in facts/facts.js
      const ids = g.blocks.flatMap((b) => b.type === "videos" || b.type === "mats" ? b.items
        : b.type === "drills" ? b.items.flatMap((d) => [...d.videos, ...(d.also || [])]) : []);
      ids.forEach((id) => inGuide.add(id));
      const blocks = g.blocks.filter((b) => !["videos", "mats", "youtube"].includes(b.type));
      return { k: "facts", t: `FACTS handbook — ${g.title}`, u: `facts/guide.html?id=${g.id}`,
               x: join(g.summary, strings(blocks), matTitles(ids)) };
    });
    for (const s of F.songs)
      recs.push({ k: "facts", t: `FACTS song — ${s.title}`, u: `${tabOf("songs").href}#song-${s.id}`,
                  x: join(s.about, strings(s.story), matTitles(s.materials)) });
    const earlier = tabOf("earlierSongs");
    recs.push({ k: "facts", t: "FACTS — songs from earlier years", u: `${earlier.href}#${earlier.anchor}`,
                x: join(F.earlierSongs.map((s) => [s.title, s.years, s.about, matTitles(s.materials)])) });
    const loose = F.materials.filter((m) => !inGuide.has(m.id) && (m.kind === "video" || m.kind === "youtube"));
    const vids = tabOf("videos"), words = tabOf("glossary");
    recs.push({ k: "facts", t: "FACTS — videos", u: `${vids.href}#${vids.anchor}`, x: join(loose.map((m) => m.title)) });
    recs.push({ k: "facts", t: "FACTS — glossary", u: `${words.href}#${words.anchor}`,
                x: join(F.glossary.map((g) => [g.term, g.meaning])) });
    return recs;
  },

  photos() {
    const w = loadWindow(["photos-meta.js"]);
    return Object.values(w.PHOTO_META).map((p) => ({ k: "photo", t: p.en, u: "photos.html", x: p.vi || "" }));
  },
};

// ---- build ---------------------------------------------------------------
// Records with the same kind + title + url (e.g. several photos with one
// caption) are merged into one result.
const records = [];
const seen = new Map();
for (const [name, fn] of Object.entries(SOURCES)) {
  for (const r of fn()) {
    if (!r.t || !r.u) throw new Error(`source ${name}: record without title/url`);
    const rec = { k: r.k, t: squash(r.t), u: r.u, x: squash(r.x || "") };
    const key = rec.k + "\n" + rec.t + "\n" + rec.u;
    const prev = seen.get(key);
    if (!prev) { seen.set(key, rec); records.push(rec); }
    else if (rec.x && !prev.x.includes(rec.x)) prev.x = join(prev.x, rec.x);
  }
}
const json = JSON.stringify({ about: "AUTO-GENERATED by search/build-index.mjs — do not edit", records }, null, 0)
  .replace(/\},\{/g, "},\n{") + "\n";

if (process.argv.includes("--check")) {
  const old = fs.existsSync(OUT) ? fs.readFileSync(OUT, "utf8") : "";
  if (old !== json) { console.log("stale: search/search-index.json — run: sh stamp.sh"); process.exit(1); }
} else {
  fs.writeFileSync(OUT, json);
  console.log(`search index: ${records.length} records, ${(json.length / 1024).toFixed(0)} KB`);
}
