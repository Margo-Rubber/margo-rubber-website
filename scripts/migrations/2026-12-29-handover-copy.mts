/**
 * MIGRATION — 3rd Shade developer handover, 29 Dec 2026: the CMS copy that
 * the 28 Dec change-plan migration does not already cover.
 *
 *   node --experimental-strip-types --env-file=.env.local scripts/migrations/2026-12-29-handover-copy.mts [--write]
 *
 * Fix 8     The IATF 16949 "targeted by the end of 2026" date, on every page
 *           that carries it, becomes the /manufacturing wording: not held,
 *           upgrade in progress. Found by walking every document, so a page
 *           added since is caught too.
 * Fix 7     /export: the India-UK agreement is in force; the EUR.1 / GSP
 *           Form A line goes.
 * Ticket 2  "95 countries" out of the footer, the home page and /about
 *           (decision 29 Dec 2026, reversing the 5 Nov keep). The hub's
 *           "+90 MORE" export tile says the same thing and goes too.
 * Ticket 5  The home page's H1 and first paragraph (its questions are in
 *           code, src/content/home-faqs.ts).
 * Ticket 7  Home: thirteen industries, with the two missing cards, and the
 *           "What We Make" heading.
 *
 * Every change names the exact current text (or substring) it replaces, so
 * anything edited since 28 Dec is reported, not overwritten. ifRevisionId;
 * drafts patched too.
 */
import { createClient } from "@sanity/client";
const write = process.argv.includes("--write");
const token = process.env.SANITY_WRITE_TOKEN;
if (!token) throw new Error("SANITY_WRITE_TOKEN is not set — run with --env-file=.env.local");
const client = createClient({ projectId: "jyg2beas", dataset: "production", apiVersion: "2024-01-01", token, useCdn: false, perspective: "raw" });

/** Replace `find` with `replace` inside any string, in any document. */
type Rule = { find: string; replace: string };
/** One field: the whole value (`from` → `to`), a substring in it, or removal of an array item. */
type Op =
  | { path: string; from: unknown; to: unknown }
  | { path: string; find: string; replace: string }
  | { unset: string; check: string }
  | { append: string; before?: string; after?: string; items: Record<string, unknown>[]; check: string };

const NOT_HELD = "IATF 16949 is not held; the upgrade is in progress.";
const RULES: Rule[] = [
  /* ── Fix 8 ──────────────────────────────────────────────────────────── */
  { find: "An IATF 16949:2016 upgrade is in progress, targeted for completion by the end of 2026, and ISO 14001 and ISO 45001 are targeted for 2027.", replace: `${NOT_HELD} ISO 14001 and ISO 45001 are targeted for 2027.` },
  { find: "An IATF 16949:2016 upgrade is in progress, targeted for completion by the end of 2026; ISO 14001 and ISO 45001 are targeted for 2027.", replace: `${NOT_HELD} ISO 14001 and ISO 45001 are targeted for 2027.` },
  { find: "An IATF 16949:2016 upgrade is in progress, targeted for completion by the end of 2026.", replace: NOT_HELD },
  { find: "We are actively upgrading our quality management system to IATF 16949:2016 and are targeting certification by the end of 2026.", replace: NOT_HELD },
  { find: "We are actively upgrading our quality management system to IATF 16949:2016, with certification targeted by the end of 2026, and ISO 14001, ISO 45001 and NORSOK/API qualification targeted for 2027.", replace: `${NOT_HELD} ISO 14001, ISO 45001 and NORSOK/API qualification are targeted for 2027.` },
  { find: "We are actively upgrading our quality management system to IATF 16949:2016, with certification targeted by the end of 2026, and ISO 14001 and ISO 45001 certification targeted for 2027.", replace: `${NOT_HELD} ISO 14001 and ISO 45001 certification is targeted for 2027.` },
  { find: "Our quality management system is being upgraded to IATF 16949:2016, with certification targeted by the end of 2026.", replace: NOT_HELD },
  { find: "IATF 16949 is targeted by the end of 2026 and is not held today.", replace: NOT_HELD },
  // A bold span in five guides: "We are upgrading to **IATF 16949, targeted by the end of 2026**."
  { find: "IATF 16949, targeted by the end of 2026", replace: "IATF 16949 (not held yet; the upgrade is in progress)" },
  // Certificate labels on part pages, the settings strip and the sponge datasheet.
  { find: "IATF 16949 — upgrade in progress, certification targeted by end 2026", replace: "IATF 16949 — not held, upgrade in progress" },
];

const DOCS: Record<string, Op[]> = {
  /* ── Fix 7 ──────────────────────────────────────────────────────────── */
  "exportPage-export": [
    {
      path: 'markets[_key=="uk"].caveat',
      find: "India and the UK are in active Free Trade Agreement negotiations. Check current duty status with your UK customs broker before placing orders on anticipated preferential treatment",
      replace: "The India-UK Comprehensive Economic and Trade Agreement has been in force since 15 July 2026. Ask your customs broker what duty applies to your part's HS code",
    },
    {
      path: 'markets[_key=="eu"].points[0]',
      from: "EUR.1 movement certificate or GSP Form A available for preferential origin claims",
      to: "Tell us the destination country and we will confirm which origin document your customs office needs.",
    },
  ],

  /* ── Ticket 2 ───────────────────────────────────────────────────────── */
  "siteFooter-footer": [
    { path: "brand.blurb", find: " to customer drawing, supplied to OEMs with 95 countries served.", replace: " to customer drawing." },
  ],
  "homePage-home": [
    // Ticket 2 + ticket 5 item 5: the H1 (the SEO copy and the three display lines).
    { path: "h1", from: "Precision Rubber Components Manufactured in India, Shipped to 95 Countries.", to: "Rubber Components Manufacturer and Exporter in Nashik, India" },
    { path: "hero.h1Lines", from: ["Precision Rubber Components", "*Manufactured in India,*", "95 Countries Served"], to: ["Rubber Components", "*Manufacturer and Exporter*", "in Nashik, India"] },
    { unset: 'hero.cards[_key=="95"]', check: "Countries Served" },
    {
      path: "hero.intro",
      from: "Margo Rubber Products is a rubber component manufacturer in Nashik, India, moulding and extruding O-rings, oil seals, rubber bushes, grommets, gaskets and diaphragms to customer drawing in eight compounds. Certified to ISO 9001:2015 for moulded rubber components. Five million components a month, FOB Nhava Sheva. Quotation in 48 hours.",
      to: "Margo Rubber Products is a rubber components manufacturer in Nashik, India, moulding and extruding O-rings, oil seals, rubber bushes, grommets, gaskets and diaphragms to customer drawing in eight compounds. It is certified to ISO 9001:2015 for moulded rubber components and ships FOB Nhava Sheva. Quotation in 48 hours.",
    },
    { path: "exportMarkets.lines", from: ["95 Countries Served.", "*Eighteen playbooks. Five live lanes.*"], to: ["Export Lanes", "*from Nashik*"] },
    { path: "exportMarkets.standfirst", find: "from Nashik, India to 95 countries, FOB Nhava Sheva", replace: "from Nashik, India, FOB Nhava Sheva" },
    { path: "exportMarkets.noteLink.label", from: "See all 95 markets and their trade lanes", to: "See our export markets and trade lanes" },
    // Ticket 7.
    { path: "sectors.lines", from: ["Rubber Components", "*for Eleven Industries*"], to: ["Rubber Components", "*for Thirteen Industries*"] },
    { path: "portfolio.lines", from: ["Rubber Components", "*Engineered for Every Application*"], to: ["Rubber Components Manufacturer in India:", "*What We Make*"] },
    {
      append: "sectors.items",
      check: "construction",
      items: [
        {
          _key: "construction",
          _type: "homeSector",
          icon: "wrench",
          name: "Construction",
          href: "/industries/construction",
          body: "Extruded EPDM glazing and weatherseal profiles, cellular expansion joint seals, building-services gaskets and vibration mounts for plant — extruded and moulded to your drawing in Nashik.",
        },
        {
          _key: "transport",
          _type: "homeSector",
          icon: "package",
          name: "Transport — Rail & Marine",
          href: "/industries/transport",
          body: "Window, door and hatch seals in extruded EPDM, cellular acoustic insulation, gaskets and vibration mounts — made to the builder’s drawing in Nashik.",
        },
      ],
    },
  ],
  "aboutPage-about": [
    { unset: 'heroStats[_key=="95"]', check: "Export Markets" },
    {
      path: 'vision.items[_key=="target"].body',
      find: "We have screened 95 countries, written country-level sourcing playbooks for 18 of them, and set an activation order of five:",
      replace: "We have written country-level sourcing playbooks for 18 countries and set an activation order of five:",
    },
    { path: 'vision.items[_key=="target"].foot', from: "95 markets screened · 18 playbooks written · 5 lanes first", to: "18 playbooks written · 5 lanes first" },
    { path: "presence.lines", from: ["95 Markets Screened.", "Five Lanes First."], to: ["Eighteen Playbooks.", "Five Lanes First."] },
    {
      path: "presence.body",
      find: "We screened and scored 95 countries across seven regions, wrote country-level sourcing playbooks for 18, and set an activation order of five.",
      replace: "We wrote country-level sourcing playbooks for 18 countries and set an activation order of five.",
    },
  ],
  /* ── Fixes 6, 10, 11: form changes the live code already handles ─────── */
  "productsHub-products": [
    { path: 'quote.contacts[_key=="phone"].note', from: "Mon–Sat, 9am–6pm IST", to: "Sunday to Friday, 9:30 am to 6:30 pm IST" },
  ],
  "contactPage-contact": [
    // Fix 11: no Germany, no EU in the list. A plain text field takes any country.
    {
      path: 'quote.step2[_key=="contact_quote_step2_0"]',
      from: {
        _key: "contact_quote_step2_0", full: false, label: "COUNTRY", name: "country",
        options: ["Australia", "United Kingdom", "United Arab Emirates", "Saudi Arabia", "Malaysia", "United States", "Singapore", "Kenya", "Tanzania", "India", "Other"],
        placeholder: "Select country", required: true, type: "select",
      },
      to: { _key: "contact_quote_step2_0", full: false, label: "COUNTRY", name: "country", placeholder: "Your country", required: true, type: "text" },
    },
  ],
  "exportPage-export:fix10": [
    // Fix 10: a name (required) and a phone; company optional. The upload
    // field is in code (ExportBlocks.tsx) and arrives with the deploy.
    {
      path: 'quote.fields[_key=="export_quote_fields_0"]',
      from: { _key: "export_quote_fields_0", label: "COMPANY *", name: "company", placeholder: "Organisation name", required: true, type: "text" },
      to: { _key: "export_quote_fields_0", label: "COMPANY", name: "company", placeholder: "Organisation name", required: false, type: "text" },
    },
    {
      append: "quote.fields",
      before: 'quote.fields[_key=="export_quote_fields_0"]',
      check: "export_quote_fields_name",
      items: [{ _key: "export_quote_fields_name", label: "FULL NAME *", name: "name", placeholder: "Your name", required: true, type: "text" }],
    },
    {
      append: "quote.fields",
      after: 'quote.fields[_key=="export_quote_fields_2"]',
      check: "export_quote_fields_phone",
      items: [{ _key: "export_quote_fields_phone", label: "PHONE", name: "phone", placeholder: "With country code", required: false, type: "tel" }],
    },
  ],
  "siteSettings-settings": [
    // The certification record printed "Target end 2026" under the IATF card.
    { unset: 'certifications.items[_key=="settings_certifications_items_1"].target', check: "end 2026" },
  ],
  "industriesHub-industries": [
    { path: 'heroFacts[_key=="export-markets"].value', from: "AU · GB · AE · SA · MY · +90 MORE", to: "AU · GB · AE · SA · MY" },
  ],
};

const short = (v: unknown) => { const s = typeof v === "string" ? v : JSON.stringify(v); return s.length > 120 ? `${s.slice(0, 117)}…` : s; };
const get = async (id: string, path: string) => {
  const v = (await client.fetch(`*[_id == $id][0]{"v": ${path}}`, { id }))?.v;
  return path.includes("_key") && Array.isArray(v) && v.length === 1 ? v[0] : v;
};

let n = 0, manual = 0;
const patches = new Map<string, { rev: string; set: Record<string, unknown>; unset: string[]; append: { path: string; items: unknown[]; before?: string; after?: string }[] }>();
const patchFor = (id: string, rev: string) => {
  if (!patches.has(id)) patches.set(id, { rev, set: {}, unset: [], append: [] });
  return patches.get(id)!;
};

/* The rules, over every document and draft. */
const all = await client.fetch<Record<string, unknown>[]>(`*[!(_type match "sanity.*") && !(_type match "system.*")]`);
const walk = (v: unknown, p: string, hit: (path: string, s: string) => void) => {
  if (typeof v === "string") hit(p, v);
  else if (Array.isArray(v)) v.forEach((x, i) => walk(x, `${p}[${x && typeof x === "object" && "_key" in x ? `_key=="${(x as { _key: string })._key}"` : i}]`, hit));
  else if (v && typeof v === "object") for (const [k, x] of Object.entries(v)) if (!k.startsWith("_")) walk(x, p ? `${p}.${k}` : k, hit);
};
for (const doc of all) {
  walk(doc, "", (path, s) => {
    // Internal notes to the team are not on the page; leave them as written.
    if (path.startsWith("confirmWithMargo")) return;
    let out = s;
    for (const r of RULES) out = out.split(r.find).join(r.replace);
    if (out === s) return;
    patchFor(doc._id as string, doc._rev as string).set[path] = out;
    n++;
    console.log(`${doc._id} · ${path}\n    ${short(s)}\n  → ${short(out)}`);
  });
}
const left = all.flatMap((doc) => {
  const out: string[] = [];
  walk(doc, "", (path, s) => { if (/end (of )?2026/.test(s) && !path.startsWith("confirmWithMargo") && !(patches.get(doc._id as string)?.set[path])) out.push(`${doc._id} · ${path}: ${short(s)}`); });
  return out;
});
for (const l of left) { manual++; console.log("CHECK BY HAND, still dated:", l); }

/* The named fields. */
for (const [entry, ops] of Object.entries(DOCS)) {
  // "doc:label" keeps two groups of changes to one document apart in DOCS.
  const id = entry.split(":")[0];
  const docs = await client.fetch<{ _id: string; _rev: string }[]>(`*[_id in [$id, "drafts." + $id]]{_id,_rev}`, { id });
  if (!docs.some((d) => d._id === id)) { manual++; console.log("CHECK BY HAND not found:", id); continue; }
  for (const d of docs) {
    const p = patchFor(d._id, d._rev);
    for (const op of ops) {
      if ("unset" in op) {
        const cur = await get(d._id, op.unset);
        if (cur == null || (Array.isArray(cur) && !cur.length)) { console.log("already gone", d._id, op.unset); continue; }
        if (!JSON.stringify(cur).includes(op.check)) { manual++; console.log("CHECK BY HAND", d._id, op.unset); continue; }
        p.unset.push(op.unset); n++;
        console.log(`${d._id} · unset ${op.unset}`);
      } else if ("append" in op) {
        const cur = (await get(d._id, op.append)) as { _key?: string }[] | null;
        if ((cur ?? []).some((x) => x._key === op.check)) { console.log("already", d._id, op.append, op.check); continue; }
        p.append.push({ path: op.append, items: op.items, before: op.before, after: op.after }); n++;
        console.log(`${d._id} · ${op.append} + ${op.items.map((i) => i._key).join(", ")}`);
      } else {
        const base = p.set[op.path] ?? (await get(d._id, op.path));
        const to = "find" in op ? (typeof base === "string" && base.includes(op.find) ? base.replace(op.find, op.replace) : undefined) : op.to;
        if ("find" in op && typeof base === "string" && base.includes(op.replace) && !base.includes(op.find)) { console.log("already", d._id, op.path); continue; }
        if (!("find" in op) && JSON.stringify(base) === JSON.stringify(op.to)) { console.log("already", d._id, op.path); continue; }
        if (to === undefined || (!("find" in op) && JSON.stringify(base ?? null) !== JSON.stringify(op.from))) {
          manual++; console.log("CHECK BY HAND", d._id, op.path, "\n    now:", short(base)); continue;
        }
        p.set[op.path] = to; n++;
        console.log(`${d._id} · ${op.path}\n    ${short(base)}\n  → ${short(to)}`);
      }
    }
  }
}

if (write) {
  for (const [id, p] of patches) {
    if (!Object.keys(p.set).length && !p.unset.length && !p.append.length) continue;
    // One transaction; each insert is its own patch (a patch takes one insert).
    const tx = client.transaction();
    if (Object.keys(p.set).length || p.unset.length) {
      let first = client.patch(id).ifRevisionId(p.rev);
      if (Object.keys(p.set).length) first = first.set(p.set);
      if (p.unset.length) first = first.unset(p.unset);
      tx.patch(first);
    }
    for (const a of p.append) {
      const one = client.patch(id);
      tx.patch(a.before ? one.insert("before", a.before, a.items) : a.after ? one.insert("after", a.after, a.items) : one.append(a.path, a.items));
    }
    await tx.commit();
  }
}
console.log(`${n} change(s) ${write ? "WRITTEN" : "to write (dry run)"}${manual ? `, ${manual} to check by hand` : ""}`);
