/**
 * MIGRATION — 3rd Shade developer handover, 29 Dec 2026: Ticket 6 (links to
 * the pages that sell), the Fix 11 link from pads to bumper stops, and the
 * Ticket 13 /about description.
 *
 *   node --experimental-strip-types --env-file=.env.local scripts/migrations/2026-12-30-handover-links.mts [--write]
 *
 * Safe on the code live today: every sentence added here goes into a field
 * the live code already draws through emphasised() / LinkedText (category
 * intro, CTA band body, industry application cards; not the industry
 * component cards, which print their body as plain text), so the
 * [words](/path) become links, not raw brackets. The four new links that
 * need code first (the /products, /export and two part-page intros) are in
 * 2026-12-30-handover-forms-after-deploy.mts; the three guide links are in
 * the MDX files.
 *
 * Two kinds of change:
 *   set — exact current value → new value (link words on cards)
 *   add — a sentence appended to a paragraph, skipped if its link is there
 * Drafts are patched too; ifRevisionId on every write.
 */
import { createClient } from "@sanity/client";
const write = process.argv.includes("--write");
const token = process.env.SANITY_WRITE_TOKEN;
if (!token) throw new Error("SANITY_WRITE_TOKEN is not set — run with --env-file=.env.local");
const client = createClient({ projectId: "jyg2beas", dataset: "production", apiVersion: "2024-01-01", token, useCdn: false, perspective: "raw" });

type Op =
  | { path: string; from: string; to: string }
  | { path: string; add: string }
  | { path: string; push: Record<string, unknown>; key: string };

/** A Portable Text paragraph with one internal link in it. */
const para = (key: string, before: string, words: string, href: string, after: string) => ({
  _key: key,
  _type: "block",
  style: "normal",
  markDefs: [{ _key: `${key}-l`, _type: "link", href }],
  children: [
    { _key: `${key}-a`, _type: "span", marks: [], text: before },
    { _key: `${key}-b`, _type: "span", marks: [`${key}-l`], text: words },
    { _key: `${key}-c`, _type: "span", marks: [], text: after },
  ],
});

const DOCS: Record<string, Op[]> = {
  /* ── Ticket 6: existing links, new words ─────────────────────────────── */
  "productCategory-bonded-components": [
    { path: 'sections[_key=="applications"].items[_key=="bonded-bushes-and-sleeves"].name', from: "Bonded bushes and sleeves", to: "Silent block bushes and sleeves" },
  ],
  "homePage-home": [
    { path: 'portfolio.items[_key=="bushes-bushings"].name', from: "Rubber Bushes", to: "Silent Block Bushes" },
    { path: 'portfolio.items[_key=="oil-seals"].name', from: "Oil Seals", to: "Rubber Oil Seals" },
    { path: 'portfolio.items[_key=="gaskets"].name', from: "Gaskets", to: "Rubber Gaskets" },
    // New link: the hero intro links named phrases through introLinks.
    { path: "hero.intro", add: "We also make rubber to metal bonded parts such as mounts, bushes and rollers." },
    { path: "hero.introLinks", key: "bonded-components", push: { _key: "bonded-components", _type: "introLink", label: "rubber to metal bonded parts", href: "/products/bonded-components" } },
  ],
  "productCategory-anti-vibration-mounts": [
    { path: 'sections[_key=="partsGrid"].items[_key=="bumper-stopper"].name', from: "Bumper Stopper", to: "Rubber Bumper Stops" },
    { path: "intro", add: "For suspension arms, engine links and chassis pivots, see our [silent block bushes](/products/bushes)." },
  ],
  "industry-ev-energy-storage-renewables": [
    { path: 'sections[_key=="section-1"].items[_key=="items_0"].name', from: "Battery-pack gaskets", to: "EV battery pack gaskets" },
  ],
  "productCategory-gaskets": [
    { path: 'sections[_key=="partsGrid"].items[_key=="cat-gk-01"].name', from: "EV battery-pack & charger gaskets", to: "EV battery pack & charger gaskets" },
    { path: 'sections[_key=="cta"].body', add: "Passing a cable through a panel? See our [custom rubber grommets](/products/grommets)." },
  ],
  "industry-food-beverage-pharma": [
    { path: 'sections[_key=="section-1"].items[_key=="items_0"].name', from: "Sanitary tri-clamp (ferrule) gaskets", to: "Sanitary tri-clamp gaskets DIN 32676" },
  ],
  "industry-electrical-electronics": [
    // The card title and the linked word in the cable management card.
    { path: 'sections[_key=="components"].items[_key=="grommets"].name', from: "Grommets", to: "Rubber grommets" },
    {
      path: 'sections[_key=="applications"].items[_key=="cable-management"].body',
      from: "[Grommets](/products/grommets) and pass-through seals sized to your panel thickness and cable diameter, in open, blind, multi-hole and bulkhead configurations.",
      to: "[Rubber grommets](/products/grommets) and pass-through seals sized to your panel thickness and cable diameter, in open, blind, multi-hole and bulkhead configurations.",
    },
  ],
  "productCategory-seals": [
    { path: 'sections[_key=="types"].items[_key=="plunger-cups"].name', from: "Plunger cups", to: "Plunger seals and cups" },
  ],

  /* ── Ticket 6: new links in the page text ────────────────────────────── */
  "productCategory-bushes": [
    { path: "intro", add: "Bushes with a metal sleeve are [rubber to metal bonded parts](/products/bonded-components): the rubber cures onto the metal in the mould." },
    { path: 'sections[_key=="cta"].body', add: "For a cable through a panel you need a different part: see our [rubber grommets](/products/grommets)." },
  ],
  "industry-automotive": [
    { path: 'sections[_key=="applications"].items[_key=="body-interior"].body', add: "For bonnets, boot lids and doors, see our [rubber bump stops](/products/anti-vibration-mounts/bumper-stopper)." },
  ],
  "productCategory-sponge-foam-rubber": [
    { path: "intro", add: "For traction-battery packs and energy storage cabinets, see our [battery pack lid gaskets](/products/gaskets/ev-battery-pack-gaskets)." },
  ],
  "industry-pumps-valves": [
    { path: 'sections[_key=="applications"].items[_key=="centrifugal-pumps"].body', add: "For pump shafts in hot oil, fuel or aggressive chemicals, see our [FKM seals](/products/oil-seals/fkm)." },
  ],
  "industry-agriculture": [
    { path: 'sections[_key=="applications"].items[_key=="spraying-fluid-handling"].body', add: "For sprayer pumps, see our [plunger seals for sprayers](/products/seals/plunger-seals)." },
  ],
  "productCategory-diaphragms": [
    { path: "intro", add: "If your pump uses a plunger and not a diaphragm, see our [plunger seals and cups](/products/seals/plunger-seals)." },
  ],

  /* ── Ticket 6: the two guides kept in Sanity get a closing paragraph ─── */
  "resource-rubber-to-metal-bonded-parts-guide": [
    { path: "body", key: "t6-bonded", push: para("t6-bonded", "Have a drawing ready? See what we make as a ", "rubber to metal bonded parts manufacturer", "/products/bonded-components", ".") },
  ],
  "resource-fkm-vs-nbr-oil-seal-guide": [
    { path: "body", key: "t6-fkm", push: para("t6-fkm", "Need the part made? Margo is an ", "FKM oil seal manufacturer", "/products/oil-seals/fkm", " in Nashik, India.") },
  ],

  /* ── Fix 11: bumper stops are listed under mounts; link from pads ─────── */
  "productCategory-pads-stoppers-caps": [
    { path: "intro", add: "Bump stops for bonnets, boot lids and doors are listed with our mounts: see our [rubber bumper stoppers](/products/anti-vibration-mounts/bumper-stopper)." },
  ],

  /* ── Fix 11: a generated picture of a mould was described as Margo's
         floor. Describe what it shows; claim no place. ───────────────── */
  "imageOverride-certifications__facility__press-close": [
    { path: "alt", from: "workers operating heavy machinery at Margo Rubber", to: "Compression mould with two moulded rubber diaphragms" },
  ],
  "certificationsPage-certifications": [
    { path: 'facility.gallery[_key=="certifications_facility_gallery_0"].alt', from: "Workers operating heavy machinery on the production floor", to: "Compression mould with two moulded rubber diaphragms" },
  ],

  /* ── Ticket 13: /about description, 151 characters ───────────────────── */
  "aboutPage-about": [
    // Fix 11: the press-floor picture is generated; its (hidden) caption named Nashik.
    { path: "manufacturing.main.caption", from: "Main production floor · Nashik", to: "Compression moulding presses" },
    {
      path: "seo.description",
      from: "Rubber moulding company in Vilholi, Nashik, Maharashtra, since 2005. Eight compounds mixed in-house, parts moulded to drawing. ISO 9001:2015 for moulded parts.",
      to: "Rubber moulding company in Vilholi, Nashik, Maharashtra, since 2005. Eight compounds mixed in-house, parts moulded to drawing. ISO 9001:2015 certified.",
    },
  ],
};

const short = (v: unknown) => { const s = typeof v === "string" ? v : JSON.stringify(v); return s.length > 120 ? `…${s.slice(-117)}` : s; };
const linkOf = (s: string) => s.match(/\]\(([^)]+)\)/)?.[1];
let n = 0, manual = 0;
for (const [id, ops] of Object.entries(DOCS)) {
  const docs = await client.fetch<{ _id: string; _rev: string }[]>(`*[_id in [$id, "drafts." + $id]]{_id,_rev}`, { id });
  if (!docs.length) { manual++; console.log("MISSING", id); continue; }
  for (const d of docs) {
    const set: Record<string, unknown> = {};
    const inserts: { path: string; items: unknown[] }[] = [];
    for (const op of ops) {
      let cur = (await client.fetch(`*[_id == $id][0]{"v": ${op.path}}`, { id: d._id }))?.v;
      if (op.path.includes("_key") && Array.isArray(cur)) cur = cur.length === 1 ? cur[0] : undefined;
      if ("push" in op) {
        if (!Array.isArray(cur)) { manual++; console.log("CHECK BY HAND", d._id, op.path, "is not a list"); continue; }
        if (cur.some((x: { _key?: string }) => x._key === op.key)) { console.log("already", d._id, op.path, op.key); continue; }
        inserts.push({ path: op.path, items: [op.push] }); n++;
        console.log(`${d._id} · ${op.path} + ${op.key}`);
        continue;
      }
      if (typeof cur !== "string") { manual++; console.log("CHECK BY HAND", d._id, op.path, "now:", short(cur)); continue; }
      if ("add" in op) {
        const href = linkOf(op.add);
        if (cur.includes(op.add) || (href && cur.includes(`](${href})`))) { console.log("already", d._id, op.path); continue; }
        const base = cur.trimEnd();
        set[op.path] = `${base}${/[.!?]$/.test(base) ? "" : "."} ${op.add}`; n++;
        console.log(`${d._id} · ${op.path}\n    + ${op.add}`);
      } else {
        if (cur === op.to) { console.log("already", d._id, op.path); continue; }
        if (cur !== op.from) { manual++; console.log("CHECK BY HAND", d._id, op.path, "now:", short(cur)); continue; }
        set[op.path] = op.to; n++;
        console.log(`${d._id} · ${op.path}\n    ${op.from} → ${op.to}`);
      }
    }
    if (!write || (!Object.keys(set).length && !inserts.length)) continue;
    const tx = client.transaction();
    if (Object.keys(set).length) tx.patch(client.patch(d._id).ifRevisionId(d._rev).set(set));
    for (const i of inserts) tx.patch(client.patch(d._id).setIfMissing({ [i.path]: [] }).append(i.path, i.items));
    await tx.commit();
  }
}
console.log(`${n} change(s) ${write ? "WRITTEN" : "to write (dry run)"}${manual ? `, ${manual} to check by hand` : ""}`);
