/**
 * Blog content model.
 *
 * Posts are typed data modules (same idiom as lib/content/products.ts and
 * market-cities.ts) rendered by app/blog/[slug]/page.tsx. There is no CMS in
 * this project — editing a post means editing its file under
 * lib/content/blog/posts/.
 *
 * [CONFIRM] markers: write them inline in body text as `[CONFIRM: what to ask]`.
 * The renderer (components/blog/BlogBody.tsx) picks them up and styles them as
 * a visible flag so they can't be missed before publish. Do NOT replace them
 * with invented figures — a wrong number in a B2B guide is worse than a gap.
 */

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string; id: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  /** Renders as a real <table> on desktop, stacked label/value cards on mobile. */
  | { type: "table"; caption: string; headers: string[]; rows: string[][] }
  /** Pull-out note. Use for "ask your supplier this" style asides. */
  | { type: "callout"; title: string; text: string };

export type BlogFaq = { question: string; answer: string };

export type BlogPost = {
  slug: string;
  /** <title> — unique, <=60 chars, brand name exactly once, topic near the front. */
  title: string;
  /** <h1> — matches title intent without being byte-identical. */
  h1: string;
  /** <meta description> — 120-155 chars, states the specific angle. */
  description: string;
  /** Card/related-post summary. Shorter and punchier than the meta description. */
  excerpt: string;
  /** ISO date. Used for Article JSON-LD datePublished and the visible byline. */
  datePublished: string;
  /** Optional, for Article JSON-LD dateModified. */
  dateModified?: string;
  /** Hero image path under /public. */
  image: string;
  /** Specific descriptive alt text, pattern: "[product/scenario], Arth Fitness". */
  imageAlt: string;
  /** Shown as an eyebrow above the H1. */
  category: string;
  readingTimeMinutes: number;
  body: Block[];
  /** Only populate when the post has a genuine buyer-question block. */
  faqs?: BlogFaq[];
  /** Product/page paths this post should link to from its CTA area. */
  productLinks: { href: string; label: string }[];
  /** Slugs of 2-3 other posts for the related-posts block. */
  relatedSlugs: string[];
};
