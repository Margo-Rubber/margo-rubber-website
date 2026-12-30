/**
 * MIGRATION — the O-rings hero photo, and two photo descriptions (21 Dec 2026).
 *
 *   node --experimental-strip-types --env-file=.env.local scripts/migrations/2026-12-21-hero-photos.mts [--write]
 *
 * 1. /products/o-rings takes its hero from the slot "products.o-rings.material.nr",
 *    the natural rubber compound card. On 27 Oct that slot was given a photo of
 *    two slabs of raw rubber, so phones, the image sitemap and the share card
 *    have shown those instead of O-rings since. Points it at the page's own
 *    slot, "products.o-rings.hero". Desktop uses the wide photo, unchanged.
 * 2. Two hero uploads carry the slot's label as their alt text ("… wide hero
 *    photo (desktop)"). Describes the photos instead.
 *
 * Independent of any deploy. Exact current value only; ifRevisionId; drafts
 * patched too.
 */
import { createClient } from "@sanity/client";
const write = process.argv.includes("--write");
const token = process.env.SANITY_WRITE_TOKEN;
if (!token) throw new Error("SANITY_WRITE_TOKEN is not set — run with --env-file=.env.local");
const client = createClient({ projectId: "jyg2beas", dataset: "production", apiVersion: "2024-01-01", token, useCdn: false, perspective: "raw" });

const CHANGES = [
  { id: "productCategory-o-rings", path: "hero.image", from: "products.o-rings.material.nr", to: "products.o-rings.hero" },
  { id: "imageOverride-products__oil-seals__hero-wide", path: "alt", from: "Oil Seals page — wide hero photo (desktop)", to: "Black rubber rotary oil seal on a dark grey studio surface" },
  { id: "imageOverride-products__rubber-mats__hero", path: "alt", from: "Rubber Mats — hero photograph", to: "Six black rubber mat samples with ribbed, studded, checker, plain and perforated surfaces" },
];

let n = 0;
for (const { id, path, from, to } of CHANGES) {
  const docs = await client.fetch<{ _id: string; _rev: string; v: string }[]>(`*[_id in [$id, "drafts." + $id]]{_id,_rev,"v":${path}}`, { id });
  if (!docs.some((d) => d._id === id)) console.log("CHECK BY HAND not found:", id);
  for (const d of docs) {
    if (d.v === to) { console.log("already", d._id); continue; }
    if (d.v !== from) { console.log("CHECK BY HAND", d._id, d.v); continue; }
    n++; console.log(`${d._id} · ${path}\n    ${from}\n  → ${to}`);
    if (write) await client.patch(d._id).ifRevisionId(d._rev).set({ [path]: to }).commit();
  }
}
console.log(`${n} change(s) ${write ? "WRITTEN" : "to write (dry run)"}`);
