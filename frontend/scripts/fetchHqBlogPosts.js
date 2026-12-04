/* eslint-disable */
/**
 * Pulls this site's PUBLISHED blog posts from HQ (the owner's dashboard) and
 * writes them to src/data/blogPostsHq.js, which src/data/blogPosts.js spreads
 * into ALL_BLOG_POSTS like its other batch files — so HQ posts get a
 * /blog/<slug> page, a card on /blog, related-post links, prerendered HTML
 * and BlogPosting JSON-LD exactly like hand-written posts.
 * scripts/syncScheduledSitemap.js adds them to the sitemap (lastmod = date).
 *
 * Runs FIRST in `prebuild` (before scripts/syncScheduledSitemap.js).
 *
 * Feed: `${HQ_BLOG_FEED_URL || DEFAULT_FEED_BASE}/bwi` — JSON, newest first.
 * Posts are validated defensively; a post is skipped (and logged) when its slug
 * is malformed or collides with an existing blog post, guide, city, route,
 * airport, venue, Maryland page or static route.
 *
 * Feed text is plain text; it is assembled into the light markdown the
 * hand-written posts use (## / ### headings, "- " lists, one paragraph per
 * line), with characters that BlogPostPage's renderer would read as markup
 * neutralised. Each post gets a stable numeric id derived from its slug (ids
 * drive relatedPosts), well clear of the hand-written ids.
 *
 * On fetch failure: with VERCEL_ENV=production the script exits non-zero, so
 * the build fails and Vercel keeps the previous deployment live (published
 * posts never disappear). Anywhere else it warns and leaves the committed file
 * as it is (the placeholder is an empty array), so dev builds, tests and fresh
 * clones work offline.
 *
 * Usage: node scripts/fetchHqBlogPosts.js
 */
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const SITE_KEY = "bwi";
const DEFAULT_FEED_BASE = "https://hq-indol-sigma.vercel.app/api/blog/feed";
const ROOT = path.resolve(__dirname, "..");
const SRC = path.join(ROOT, "src");
const OUT = path.join(SRC, "data/blogPostsHq.js");
const ATTEMPTS = 3;
const TIMEOUT_MS = 15000;
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const DEFAULT_CATEGORY = "Travel Tips";
// The author every recent hand-written batch uses.
const AUTHOR = "BWI Chauffeur Team";
const ID_BASE = 1000000;

// Images the site's existing blog posts already use. Fixed list so a post
// keeps the same image across builds.
const IMAGES = [
  "/images/blog/airport-dropoff.webp",
  "/images/blog/airport-tarmac-sunset.webp",
  "/images/blog/airport-terminal-glass.webp",
  "/images/blog/landmark-annapolis-1.webp",
  "/images/blog/landmark-annapolis-2.webp",
  "/images/blog/landmark-capitol-1.webp",
  "/images/blog/scenario-airport-pickup-1.webp",
  "/images/blog/scenario-airport-pickup-2.webp",
  "/images/blog/scenario-corporate-1.webp",
  "/images/blog/scenario-corporate-2.webp",
  "/images/blog/scenario-corporate-rain.webp",
  "/images/blog/scenario-doorman.webp",
  "/images/blog/scenario-wedding-1.webp",
  "/images/blog/scenario-wedding-2.webp",
  "/images/gallery/fleet-downtown-baltimore.webp",
  "/images/gallery/mercedes-s-class-morning-pickup.webp",
  "/images/gallery/mercedes-s-class-westin-bwi.webp",
];

// Explicit routes in src/App.js.
const STATIC_SLUGS = [
  "services", "luxury-fleet", "fleet", "coverage", "booking", "blog", "faq", "about",
  "baltimore-sports-transportation", "cruise-transportation", "concert-transportation",
  "car-seat-service", "privacy-policy", "terms-conditions", "service-areas", "contact",
];

const log = (...a) => console.log("[fetchHqBlogPosts]", ...a);
const warn = (...a) => console.warn("[fetchHqBlogPosts]", ...a);

// Every slug the site already uses. blogPostsHq.js is stubbed to an empty array
// so a previous run's posts never count as collisions with themselves. Also
// returns the hand-written post ids.
function existingSlugsAndIds() {
  require("./ssr").install(); // same on-the-fly Babel compile the prerender uses
  const Module = require("module");
  const stub = new Module(OUT);
  stub.filename = OUT;
  stub.loaded = true;
  stub.exports = { HQ_BLOG_POSTS: [] };
  require.cache[OUT] = stub;
  const load = (f) => require(path.join(SRC, f));
  const posts = load("data/blogPosts").ALL_BLOG_POSTS;
  const slugs = [
    ...posts.map((p) => p.slug),
    ...load("data/guides").ALL_GUIDES.map((p) => p.slug),
    ...load("data/cities").CITIES.map((c) => `limo-service-${c.slug}`),
    ...load("data/bwiRoutes").BWI_ROUTES.map((p) => p.slug),
    ...load("data/airportPages").AIRPORT_PAGES.map((p) => p.slug),
    ...load("data/concertVenues").CONCERT_VENUES.map((p) => p.slug),
    ...load("data/marylandPages").MARYLAND_PAGES.map((p) => p.slug),
  ];
  return { slugs: new Set([...slugs, ...STATIC_SLUGS]), ids: new Set(posts.map((p) => p.id)) };
}

async function fetchFeed(url) {
  let lastErr;
  for (let attempt = 1; attempt <= ATTEMPTS; attempt++) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
    try {
      const res = await fetch(url, { headers: { Accept: "application/json" }, signal: ctrl.signal });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      if (!json || typeof json !== "object" || !Array.isArray(json.posts)) {
        throw new Error("response has no posts array");
      }
      if (json.site && json.site !== SITE_KEY) throw new Error(`feed is for site "${json.site}"`);
      return json;
    } catch (err) {
      lastErr = err;
      warn(`attempt ${attempt}/${ATTEMPTS} failed: ${err && err.message ? err.message : err}`);
      if (attempt < ATTEMPTS) await new Promise((r) => setTimeout(r, 1000 * attempt));
    } finally {
      clearTimeout(timer);
    }
  }
  throw lastErr;
}

const str = (v) => (typeof v === "string" ? v.trim() : "");
const strList = (v) => (Array.isArray(v) ? v.map(str).filter(Boolean) : []);
// Plain text -> one safe line for BlogPostPage's light-markdown renderer:
// no line breaks, no **bold** / *italic* / [text](url) / table markup.
const md = (s) =>
  String(s).replace(/\s+/g, " ").replace(/\*/g, "").replace(/\]\(/g, "] (").replace(/\|/g, "/").trim();
// A paragraph must not start like a heading or list item.
const para = (s) => md(s).replace(/^(#+\s+|-\s+|✓\s+)/, "").replace(/^(\d+)\.(\s)/, "$1)$2");

function easternDate(iso) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/New_York", year: "numeric", month: "2-digit", day: "2-digit",
  }).format(d);
}

function pickImage(slug) {
  const n = crypto.createHash("sha1").update(slug).digest().readUInt32BE(0);
  return IMAGES[n % IMAGES.length];
}

function mapBlock(b) {
  if (!b || typeof b !== "object") return null;
  const heading = str(b.heading);
  const paragraphs = strList(b.paragraphs);
  const list = strList(b.list);
  if (!heading || (!paragraphs.length && !list.length)) return null;
  const subsections = (Array.isArray(b.subsections) ? b.subsections : []).map(mapBlock).filter(Boolean);
  return { heading, paragraphs, list, subsections };
}

function blockMd(b, level) {
  const out = [`${"#".repeat(level)} ${md(b.heading)}`, ""];
  for (const p of b.paragraphs) out.push(para(p), "");
  if (b.list.length) out.push(...b.list.map((li) => `- ${md(li)}`), "");
  for (const sub of b.subsections) out.push(blockMd(sub, Math.min(level + 1, 3)));
  return out.join("\n");
}

// Feed post -> this site's post shape (see the hand-written batches in
// src/data/blogPosts*.js).
function mapPost(raw) {
  if (!raw || typeof raw !== "object") return { error: "not an object" };
  const slug = str(raw.slug);
  const title = str(raw.title);
  if (!slug || !SLUG_RE.test(slug)) return { error: `invalid slug "${slug}"` };
  if (!title) return { error: "missing title" };
  const sections = (Array.isArray(raw.sections) ? raw.sections : []).map(mapBlock).filter(Boolean);
  if (!sections.length) return { error: "no usable sections" };
  const iso = DATE_RE.test(str(raw.date)) ? str(raw.date) : easternDate(raw.publishedAt);
  if (!DATE_RE.test(iso)) return { error: "missing date" };
  const intro = strList(raw.intro);
  const excerpt = str(raw.excerpt) || str(raw.metaDescription) || intro[0] || sections[0].paragraphs[0] || title;
  const relatedLinks = (Array.isArray(raw.relatedLinks) ? raw.relatedLinks : [])
    .map((l) => ({ label: str(l && l.label), to: str(l && l.to) }))
    .filter((l) => l.label && l.to.startsWith("/") && !l.to.startsWith("//"));
  const faqs = (Array.isArray(raw.faqs) ? raw.faqs : [])
    .map((f) => ({ question: md(str(f && f.q)), answer: md(str(f && f.a)) }))
    .filter((f) => f.question && f.answer)
    // Marks HQ FAQs so lib/faqExtras.js ensureFiveFaqs never tops them up.
    .map((f) => ({ ...f, hq: true }));
  const lead = intro.length ? intro : [excerpt];
  const content =
    "\n" + [...lead.map(para), "", ...sections.map((s) => blockMd(s, 2))].join("\n\n").replace(/\n{3,}/g, "\n\n").trim() + "\n";
  const post = {
    id: 0, // assigned in main()
    slug,
    title,
    seoTitle: str(raw.metaTitle) || title,
    seoDescription: str(raw.metaDescription) || excerpt,
    excerpt,
    date: iso,
    author: AUTHOR,
    category: str(raw.category) || DEFAULT_CATEGORY,
    image: pickImage(slug),
    content,
    faqs,
    hq: true,
  };
  if (relatedLinks.length) post.relatedLinks = relatedLinks;
  return { post, sortKey: `${iso}${str(raw.publishedAt)}` };
}

function writeModule(posts) {
  const banner =
    "// AUTO-GENERATED by scripts/fetchHqBlogPosts.js (first step of `prebuild`)\n" +
    "// from the HQ blog feed. Do not hand-edit: it is overwritten on every\n" +
    "// production build. The committed version is an empty placeholder so dev\n" +
    "// builds, tests and fresh clones work offline. Same shape as the other\n" +
    "// src/data/blogPosts*.js batches (plus `hq: true`); spread into\n" +
    "// ALL_BLOG_POSTS in blogPosts.js. Import-free on purpose.\n";
  const body = `${banner}export const HQ_BLOG_POSTS = ${JSON.stringify(posts, null, 2)};\n`;
  const tmp = `${OUT}.tmp`;
  fs.writeFileSync(tmp, body);
  fs.renameSync(tmp, OUT);
}

async function main() {
  const base = (process.env.HQ_BLOG_FEED_URL || DEFAULT_FEED_BASE).replace(/\/+$/, "");
  const url = `${base}/${SITE_KEY}`;
  log(`fetching ${url}`);
  let feed;
  try {
    feed = await fetchFeed(url);
  } catch (err) {
    const msg = err && err.message ? err.message : String(err);
    if (process.env.VERCEL_ENV === "production") {
      console.error(`[fetchHqBlogPosts] ERROR: could not fetch the HQ blog feed (${msg}). Failing the production build so the previous deployment stays live.`);
      process.exit(1);
    }
    warn(`could not fetch the HQ blog feed (${msg}); keeping ${path.relative(ROOT, OUT)} as it is.`);
    return;
  }

  const { slugs: taken, ids: usedIds } = existingSlugsAndIds();
  const seen = new Set();
  const mapped = [];
  for (const raw of feed.posts) {
    const { post, sortKey, error } = mapPost(raw);
    const label = raw && raw.slug ? `"${raw.slug}"` : "(no slug)";
    if (error) { warn(`skipping post ${label}: ${error}`); continue; }
    if (taken.has(post.slug)) { warn(`skipping post "${post.slug}": slug collides with an existing post/page/route`); continue; }
    if (seen.has(post.slug)) { warn(`skipping post "${post.slug}": duplicate slug in feed`); continue; }
    seen.add(post.slug);
    mapped.push({ post, sortKey });
  }
  // Oldest first, like the rest of ALL_BLOG_POSTS (newer batches are appended last).
  mapped.sort((a, b) => a.sortKey.localeCompare(b.sortKey));
  const posts = mapped.map((m) => m.post);
  // Stable numeric id from the slug (relatedPosts and BlogPostPage key on ids),
  // far above the hand-written ids; probe forward on the rare collision.
  for (const post of posts) {
    let id = ID_BASE + (crypto.createHash("sha1").update(post.slug).digest().readUInt32BE(4) % 9000000);
    while (usedIds.has(id)) id += 1;
    usedIds.add(id);
    post.id = id;
  }
  writeModule(posts);
  log(`wrote ${posts.length} HQ post(s) to ${path.relative(ROOT, OUT)} (${feed.posts.length} in feed).`);
}

main().catch((err) => {
  console.error("[fetchHqBlogPosts] ERROR:", err && err.stack ? err.stack : err);
  if (process.env.VERCEL_ENV === "production") process.exit(1);
});
