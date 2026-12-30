/**
 * MIGRATION — O-ring size chart: the size count, the search description and
 * links to it (21 Dec 2026).
 *
 *   node --experimental-strip-types --env-file=.env.local scripts/migrations/2026-12-21-size-chart-count-and-links.mts [--write]
 *
 * 1. The guide says "−001 to −475, 369 sizes" in three places. That range
 *    holds 349: 50 + 77 + 84 + 87 + 51, counted from the standard's table
 *    (src/content/as568.ts). 369 is the total only with the 20 tube-fitting
 *    boss sizes, −901 to −932, which that sentence leaves out.
 * 2. The search description says the page now lists every size.
 * 3. Two pages linked to the size chart and two to the sponge datasheet
 *    (crawl of 20 Dec). Adds "Further reading" links from related pages.
 *
 * Run with --write only once the chart itself is live: the description
 * promises it. Exact current value only; ifRevisionId; drafts patched too.
 */
import { createClient } from "@sanity/client";
const write = process.argv.includes("--write");
const token = process.env.SANITY_WRITE_TOKEN;
if (!token) throw new Error("SANITY_WRITE_TOKEN is not set — run with --env-file=.env.local");
const client = createClient({ projectId: "jyg2beas", dataset: "production", apiVersion: "2024-01-01", token, useCdn: false, perspective: "raw" });

const SIZES = "o-ring-size-chart", FKM = "fkm-vs-nbr-oil-seal-guide", SPONGE = "sponge-foam-datasheet";
type Change = { path: string; from: unknown; to: unknown } | { path: string; fixCount: true };

/** The one wrong phrase, corrected; the rest of the text is left exactly as it is. */
const WRONG = "369 sizes", RIGHT = "349 sizes";

const CHANGES: Record<string, Change[]> = {
  "resource-o-ring-size-chart": [
    { path: 'body[_key=="t5"].rows[0]', fixCount: true },
    { path: 'body[_key=="bh"].children[_key=="sg"].text', fixCount: true },
    { path: 'faqs[_key=="what-do-the-numbers-in-an-as568-o-ring-s"].a', fixCount: true },
    {
      path: "seo.description",
      from: "How to read an O-ring size: AS568 dash numbers, the ISO 3601-1 codes that replaced BS 1806, and how to measure a ring you already have. With the groove standard that decides the fit.",
      to: "All 349 AS568 O-ring sizes in mm and inches, searchable, with CSV. How to read AS568, ISO 3601-1 and BS 1806 codes, and measure a ring you already have.",
    },
    { path: "related.resources", from: [], to: [FKM] },
  ],
  "resource-fkm-vs-nbr-oil-seal-guide": [{ path: "related.resources", from: [], to: [SIZES] }],
  "resource-silicone-vs-epdm-high-temperature-seals": [{ path: "related.resources", from: [], to: [SIZES] }],
  "sku-o-rings--seal-filler-cap-o-rings": [{ path: "related.resources", from: [], to: [SIZES] }],
  "industry-oil-gas": [{ path: "related.resources", from: [FKM], to: [FKM, SIZES] }],
  "industry-water-fluid-management": [{ path: "related.resources", from: [], to: [SIZES] }],
  "sku-sponge-foam-rubber--c-pillar-garnish-seal": [{ path: "related.resources", from: [], to: [SPONGE] }],
  "sku-sponge-foam-rubber--foam-gaskets": [{ path: "related.resources", from: [], to: [SPONGE] }],
};

const show = (v: unknown) => {
  const s = typeof v === "string" ? v : JSON.stringify(v);
  return s.length > 130 ? `${s.slice(0, 40)} … ${/3[46]9 sizes[^.]*\.?/.exec(s)?.[0] ?? s.slice(-80)}` : s;
};
let n = 0, manual = 0;
for (const [id, changes] of Object.entries(CHANGES)) {
  const docs = await client.fetch<{ _id: string; _rev: string }[]>(`*[_id in [$id, "drafts." + $id]]{_id,_rev}`, { id });
  if (!docs.some((d) => d._id === id)) { manual++; console.log("CHECK BY HAND not found:", id); }
  for (const d of docs) {
    const set: Record<string, unknown> = {};
    for (const change of changes) {
      const { path } = change;
      const got = (await client.fetch(`*[_id == $id][0]{"v": ${path}}`, { id: d._id }))?.v;
      // A [_key=="…"] path reads back as a list of its matches.
      const one = path.includes("_key") && got?.length === 1 ? got[0] : got;
      let from: unknown, to: unknown;
      if ("fixCount" in change) {
        const parts = typeof one === "string" ? one.split(WRONG) : [];
        from = parts.length === 2 ? one : `one "${WRONG}"`;
        to = parts.length === 2 ? parts.join(RIGHT) : one?.includes?.(RIGHT) ? one : undefined;
      } else ({ from, to } = change);
      const cur = one ?? (Array.isArray(from) ? [] : null);
      if (JSON.stringify(cur) === JSON.stringify(to)) { console.log("already", d._id, path); continue; }
      if (JSON.stringify(cur) !== JSON.stringify(from)) { manual++; console.log("CHECK BY HAND", d._id, path, cur); continue; }
      set[path] = to; n++;
      console.log(`${d._id} · ${path}\n    ${show(from)}\n  → ${show(to)}`);
    }
    if (write && Object.keys(set).length) await client.patch(d._id).ifRevisionId(d._rev).set(set).commit();
  }
}
console.log(`${n} change(s) ${write ? "WRITTEN" : "to write (dry run)"}${manual ? `, ${manual} to check by hand` : ""}`);
