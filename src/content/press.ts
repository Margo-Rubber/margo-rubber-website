/**
 * PRESS AND INSIGHTS — the entries /press and /insights render
 * (3rd Shade tickets P01 and P08, 18 Nov 2026).
 *
 * Everything factual on /press (name, founding year, address, capacity,
 * certification, contact) is read from Site settings, so the fact sheet can
 * never disagree with the rest of the site. What lives here is what only a
 * person can supply: the MD's statement and the list of coverage and
 * off-site articles. Both start empty. Nothing is invented to fill them —
 * an empty slot renders nothing.
 */

/**
 * The managing director's statement (input P09: 150 words + one real photo,
 * signed off in writing by Mehboob Shaikh). Leave `null` until that sign-off
 * exists; the section appears the moment this is filled.
 */
export const MD_STATEMENT: null | {
  /** The approved text, word for word. Paragraphs separated by a blank line. */
  text: string;
  name: string;
  role: string;
  /** ISO date of the written sign-off. */
  approvedOn: string;
  /** A file under /public, e.g. "/images/press/md-statement.jpg". */
  photo?: { src: string; alt: string; width: number; height: number };
} = null;

/** The files a journalist can download. Paths are under /public. */
export const LOGO_FILES: { label: string; href: string; format: string; size: string }[] = [
  { label: "Margo logo", href: "/images/brand/margo-logo.png", format: "PNG", size: "303 × 265 px" },
  { label: "Margo mark", href: "/images/brand/margo-mark.png", format: "PNG", size: "528 × 528 px" },
  // SVG versions: ticket P01 asks for them. Add here once a vector master
  // exists — none is in the repository (18 Nov 2026).
];

export type InsightItem = {
  /** "press" = coverage of Margo by a publisher; "article" = a piece Margo wrote that was published elsewhere. */
  kind: "press" | "article";
  title: string;
  /** The publisher's name, as they write it. */
  outlet: string;
  /** The original URL — the canonical home of the piece. Always linked. */
  url: string;
  /** ISO date of publication. */
  date: string;
  /** Two or three sentences in our own words. Never the article's text. */
  summary: string;
};

/**
 * Coverage and off-site articles, newest first is not required — the page
 * sorts by date. Add an entry only once the piece is live at its URL.
 */
export const INSIGHTS: InsightItem[] = [];

/** The day /press last changed: its <lastmod> in the sitemap. Set it with a content edit. */
export const PRESS_UPDATED = "2026-12-20";

/** /insights is indexed, and in the sitemap, once it lists something. */
export const INSIGHTS_INDEXABLE = INSIGHTS.length > 0;
