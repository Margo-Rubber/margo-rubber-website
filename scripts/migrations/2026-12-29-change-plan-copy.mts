/**
 * MIGRATION — 3rd Shade website change plan, 28 Dec 2026: the CMS copy.
 * Text brought into line with the developer handover of 29 Dec 2026, which
 * replaces the plan where the two differ (minimum-order answer, no Mahindra
 * on the bushes and oil seals pages, the gaskets top, the water card).
 *
 *   node --experimental-strip-types --env-file=.env.local scripts/migrations/2026-12-29-change-plan-copy.mts [--write]
 *
 * Ticket 3  Editing notes buyers could read: two "[CONFIRM …]" notes in the
 *           supplier-evaluation guide's answers table (the CSV download is
 *           built from the same rows), and a card titled "retitled" on
 *           /industries/water-fluid-management.
 * Ticket 5  The top of nine product pages: search title, H1, the paragraph
 *           under it, and the questions the plan adds. Two more product
 *           pages (EV battery-pack and tri-clamp gaskets) live in .mdx files
 *           and were edited there. The home page waits on the "95 countries"
 *           decision (ticket 2).
 * Ticket 8  The first paragraph of /industries and six industry pages names
 *           Margo, the place and the parts.
 *
 * Exact current value only, so a field someone has edited since 28 Dec is
 * reported, not overwritten. ifRevisionId; drafts patched too. Questions are
 * appended to `faqs`, never replacing a question already there.
 */
import { createClient } from "@sanity/client";
const write = process.argv.includes("--write");
const token = process.env.SANITY_WRITE_TOKEN;
if (!token) throw new Error("SANITY_WRITE_TOKEN is not set — run with --env-file=.env.local");
const client = createClient({ projectId: "jyg2beas", dataset: "production", apiVersion: "2024-01-01", token, useCdn: false, perspective: "raw" });

type Faq = { q: string; a: string };
type Change = { path: string; from: unknown; to: unknown };
type Doc = { set?: Change[]; unset?: { path: string; check: string }[]; addFaqs?: Faq[]; addResource?: string };

const MOQ: Faq = {
  q: "What is the minimum order quantity?",
  a: "Minimum order 10,000 pieces per part number, per compound. Prototype and first-article lots are quoted separately.",
};
const EXPORT = (what: string): Faq => ({
  q: `Do you export ${what}?`,
  a: "Yes. FOB Nhava Sheva is standard. CIF, EXW and DAP are by agreement at quotation stage. The commercial invoice, packing list and certificate of origin travel with every consignment.",
});
const SAMPLE = "Yes. Send the physical sample or the drawing. We produce a dimensioned drawing and confirm compound selection before tooling.";

const DOCS: Record<string, Doc> = {
  /* ── Ticket 3 ─────────────────────────────────────────────────────────── */
  "resource-how-to-evaluate-a-rubber-manufacturer": {
    set: [
      {
        path: 'body[_key=="t2d"].rows[5]',
        from: "6 | Yes — ask and we will send photographs of parts we have made in the family you need. [CONFIRM — this answer is only publishable once real product photographs exist.]",
        to: "6 | Tell us the part family you need and we will say what we can show you.",
      },
      {
        path: 'body[_key=="t2d"].rows[6]',
        from: "7 | 60+ active customers. Lead time 3–4 weeks from an approved sample. [CONFIRM — the answer at doubled volume needs a figure from Margo.]",
        to: "7 | 60+ active customers. Lead time 3–4 weeks from an approved sample.",
      },
    ],
  },
  "industry-water-fluid-management": {
    // Handover ticket 3: delete the "retitled" heading and join its paragraph
    // to the section above. The section's own text is about continuous water
    // duty, so the card's paragraph follows it there and the card goes.
    set: [
      {
        path: 'sections[_key=="conditions"].body',
        from: "Water infrastructure runs continuously for years. Compound and geometry are selected for long-cycle durability and potable-water compatibility rather than short-run performance.",
        to: "Water infrastructure runs continuously for years. Compound and geometry are selected for long-cycle durability and potable-water compatibility rather than short-run performance. Compound and geometry are chosen for continuous running rather than intermittent duty — compression set to ASTM D395 Method B, which we test in-house, is the property that decides whether a static seal still seals after a year. A cycle count comes from your rig or a third-party laboratory, and we will support that test.",
      },
    ],
    unset: [{ path: 'sections[_key=="conditions"].items[_key=="wave"]', check: "retitled" }],
  },

  /* ── Ticket 5 ─────────────────────────────────────────────────────────── */
  "productCategory-bushes": {
    set: [
      { path: "seo.title", from: "Rubber Bush & Cushion Bush Manufacturer India | Margo Rubber", to: "Silent Block Bush Manufacturer in India | Margo Rubber" },
      {
        path: "seo.description",
        from: "Rubber bushes, cushion bushes and silent-block bushings, plain or metal-bonded, moulded to your drawing in AEM, NBR, NR or Neoprene. Nashik, India.",
        to: "Silent-block bushes, cushion bushes and rubber bushes, plain or metal-bonded, moulded to your drawing in AEM, NBR, NR or Neoprene. Nashik, India.",
      },
      { path: "h1", from: "Rubber Bushes and Cushion Bushes, Manufactured in India", to: "Silent Block Bushes and Rubber Bushes, Manufactured in India" },
      {
        path: "intro",
        from: "Margo Rubber Products moulds rubber bushes — silent-block, bonded, cushion and insulation bushes — to your bore, outer diameter and durometer at its ISO 9001:2015 certified plant in Nashik, India — including AEM, the compound Margo supplies to Mahindra & Mahindra.",
        to: "Margo Rubber Products makes rubber bushes to drawing, plain, cushion, silent-block, insulation and bonded, at its ISO 9001:2015 certified plant in Nashik, India. Silent-block sizes run 8–20 mm bore by 20–40 mm outside diameter, hardness 45–75 Shore A, dimensions held to ISO 3302-1.",
      },
      { path: 'sections[_key=="specSection"].heading', from: "Bush Types, Sizes and Construction", to: "Silent block bush sizes and other bush types" },
    ],
    addFaqs: [
      MOQ,
      {
        q: "Which rubber is used for silent block bushes?",
        a: "Natural rubber (NR) is the standard silent-block compound. It works from −20 to +90 °C and has the best fatigue life, but it is not for oil, fuel or sustained heat. Choose AEM where oil and heat act together.",
      },
      { q: "Can you make a bush from a drawing or a sample?", a: SAMPLE },
      EXPORT("bushes"),
    ],
  },
  "productCategory-bonded-components": {
    set: [
      { path: "h1", from: "Rubber Bonded to Metal in One Cure, Not Glued On After.", to: "Rubber to Metal Bonded Parts Manufacturer in India" },
      { path: "h1Accent", from: "in One Cure, Not Glued On After.", to: "Manufacturer in India" },
      {
        path: "intro",
        from: "**Mounts, bushes, rollers, plungers and sealing elements with rubber vulcanised directly onto steel, stainless, aluminium or brass — prepared, primed and cured as one part at our ISO 9001:2015 plant in Nashik.** There is no adhesive joint to fail, because there is no joint: the bond forms while the rubber cures.",
        to: "Margo Rubber Products makes rubber to metal bonded parts in Nashik, India: mounts, bushes, rollers, plungers and sealing elements. Rubber is vulcanised onto steel, stainless steel, aluminium or brass after degreasing, grit blasting, chemical treatment and priming, and the bond is tested to ASTM D429. There is no adhesive joint to fail: the bond forms while the rubber cures.",
      },
    ],
  },
  "sku-anti-vibration-mounts--bumper-stopper": {
    set: [
      { path: "seo.title", from: "Rubber Bump Stop & Bumper Stop Manufacturer | Margo Rubber", to: "Rubber Bumper Stop Manufacturer, India | Margo Rubber" },
      { path: "h1", from: "Bumper Stopper — Rubber Bump Stop", to: "Rubber Bumper Stopper and Bump Stop Manufacturer" },
      {
        path: "intro",
        from: "Moulded rubber bump stop — limits travel and absorbs the impact at the end of it on bonnets, boot lids, doors, linkages and panel closures. Moulded to your drawing or sample at our ISO 9001:2015 plant in Nashik.",
        to: "Margo Rubber Products moulds rubber bumper stops to drawing or sample in Nashik, India, for bonnets, boot lids, doors, linkages and panel closures. Typical hardness is 40–70 Shore A. Natural rubber suits sheltered positions from −20 to +90 °C; EPDM suits stops exposed to ozone and sunlight. A bump stop limits travel and absorbs the impact at the end of it.",
      },
    ],
    addFaqs: [
      MOQ,
      {
        q: "Which rubber should a bumper stop be made from?",
        a: "Natural rubber where the stop is sheltered, EPDM where it sees daylight and ozone, and NBR where oil or fuel reaches it.",
      },
      { q: "Can you copy an existing bumper stop?", a: SAMPLE },
    ],
  },
  "sku-oil-seals--fkm": {
    set: [
      { path: "h1", from: "FKM Rotary Shaft Seals — Heat, Fuel and Aggressive Chemistry", to: "FKM (Viton) Oil Seals and Shaft Seals, Made in India" },
      {
        path: "intro",
        from: "FKM rotary shaft seals for the shafts nothing else survives — to +250\u00a0°C, in fuels, hydrocarbons, hot oil and aggressive chemicals. Made to DIN 3760 and ISO 6194 sizes. Not for steam, hot water or glycol brake fluid — specify EPDM for those.",
        to: "Margo Rubber Products moulds FKM rotary shaft seals in Nashik, India, for heat, fuel, hot oil and aggressive chemicals, to DIN 3760 and ISO 6194 sizes. The standard grade works from −20 to +250\u00a0°C; the upper figure depends on grade and duration. Do not use FKM in steam, hot water or glycol brake fluid: specify EPDM.",
      },
    ],
    addFaqs: [
      MOQ,
      {
        q: "Do I need FKM or NBR?",
        a: "Below about +120 °C in plain oil, NBR does the same job. FKM costs two to three times as much, so use it where heat, fuel or aggressive chemicals demand it.",
      },
      { q: "Is FKM the same as Viton?", a: "FKM is the material class. Viton is a trademark of The Chemours Company for its FKM." },
      { q: "Can you match an existing seal?", a: SAMPLE },
    ],
    // "Under the FKM or NBR answer, add a link to the guide": the page's
    // Further Reading, which sits under the questions.
    addResource: "fkm-vs-nbr-oil-seal-guide",
  },
  "sku-seals--plunger-seals": {
    set: [
      { path: "seo.title", from: "Plunger Seals & Rubber Plunger Cups | Margo Rubber", to: "Plunger Seal Manufacturer in India | Margo Rubber" },
      { path: "h1", from: "Plunger Seals & Plunger Cups — Moulded for the Fluid You Pump", to: "Plunger Seals and Rubber Plunger Cups Manufacturer" },
      {
        path: "intro",
        from: "Moulded plunger seals and plunger cups for reciprocating pumps and sprayers, bonded to your stem where the design calls for it. The plunger sits inside the fluid on every stroke — so we choose the compound from what you are pumping, not from a default, and quote the diameter tolerance against the bore it runs in.",
        to: "Margo Rubber Products moulds plunger seals and plunger cups in Nashik, India, for reciprocating pumps and sprayers, bonded to your stem where needed. Hardness is 70 Shore A typical, 60–90 available. Send bore diameter, plunger diameter, stroke and fluid, or a sample and pump make. The plunger sits inside the fluid on every stroke, so we choose the compound from what you are pumping, and quote the diameter tolerance against the bore it runs in.",
      },
    ],
    addFaqs: [
      MOQ,
      {
        q: "Which rubber is best for a plunger seal?",
        a: "NBR for oils, fuels, greases and hydraulic fluid. EPDM for water, dosing chemicals, dilute acids and alkalis, never for oil or fuel. FKM for aggressive chemicals, solvents and hot oil.",
      },
      { q: "Can you bond the rubber to our plunger stem?", a: "Yes. The metal is prepared and the rubber is chemically bonded to it in-house." },
      { q: "Can you copy a worn plunger seal?", a: SAMPLE },
    ],
  },
  "productCategory-oil-seals": {
    set: [
      { path: "seo.title", from: "Oil Seal Manufacturer India: Static, Metal Bonded | Margo", to: "Oil Seal Manufacturer in India | Margo Rubber" },
      { path: "h1", from: "Static, Rotary and Metal Bonded Oil Seals, Manufactured in India", to: "Oil Seal Manufacturer in India: Rotary, Static and Metal Bonded" },
      { path: "h1Accent", from: "Manufactured in India", to: "Rotary, Static and Metal Bonded" },
      {
        path: "intro",
        from: "Margo Rubber Products moulds static, rotary and metal bonded oil seals to your shaft diameter, housing bore and width at its ISO 9001:2015 certified plant in Nashik, India — in AEM, FKM, NBR, EPDM and silicone, to DIN 3760 and ISO 6194 profiles or cut to print. AEM seals go to Mahindra & Mahindra for transmission applications.",
        to: "Margo Rubber Products manufactures static, rotary and metal bonded oil seals in Nashik, India, to your shaft diameter, housing bore and width, in AEM, FKM, NBR, EPDM and silicone, to DIN 3760 and ISO 6194 profiles or cut to print. Its moulded line is ISO 9001:2015 certified.",
      },
    ],
    addFaqs: [
      MOQ,
      { q: "Do you make oil seals to DIN 3760 and ISO 6194?", a: "Yes. We mould to DIN 3760 and ISO 6194 profiles, or cut to print." },
      {
        q: "Can you make an oil seal without a drawing?",
        a: "Yes. Send the worn seal, or the shaft, the bore and the width. A quotation with a compound recommendation follows within 48 hours.",
      },
    ],
  },
  "productCategory-gaskets": {
    set: [
      // Fix 5 / ticket 5 item 11: the top talks only about rubber gaskets.
      { path: "seo.title", from: "Rubber Gasket Manufacturer India: Metal Bonded | Margo", to: "Rubber Gasket Manufacturer in Nashik, India | Margo" },
      {
        path: "seo.description",
        from: "Rubber and metal bonded gaskets, moulded or die-cut, to ASME B16.21, EN 1514 or your drawing, in eight compounds. ISO 9001:2015, Nashik, India.",
        to: "Rubber gaskets moulded or die-cut to your drawing in EPDM, NBR, FKM, silicone and neoprene. Send a drawing or sample and get a quotation within 48 hours.",
      },
      { path: "h1", from: "Rubber and Metal Bonded Gaskets, Manufactured in India", to: "Rubber Gaskets, Moulded or Die-Cut to Your Drawing" },
      { path: "h1Accent", from: "Manufactured in India", to: "Moulded or Die-Cut to Your Drawing" },
      {
        path: "intro",
        from: "Margo Rubber Products moulds and die-cuts rubber gaskets to ASME B16.21, EN 1514-1 and JIS B2404 at its ISO 9001:2015 certified plant in Nashik, India — flange, enclosure, metal bonded and cut-to-print gaskets in eight compounds. Tolerance follows ISO 3302-1 and the section.",
        to: "Margo Rubber Products moulds and die-cuts rubber gaskets in Nashik, India, to ASME B16.21, EN 1514-1 and JIS B2404, in eight compounds, with tolerance to ISO 3302-1. EPDM suits water, steam and weather, NBR suits oil and fuel to +120 °C, and FKM suits chemicals to +250 °C. The range covers flange, enclosure and cut-to-print gaskets. The plant is ISO 9001:2015 certified.",
      },
    ],
    addFaqs: [
      MOQ,
      { q: "Do you make die-cut or moulded gaskets?", a: "Both. Flat shapes are die-cut from sheet. Shaped sections are moulded in a tool." },
      EXPORT("gaskets"),
    ],
  },
  "productCategory-grommets": {
    set: [
      { path: "seo.title", from: "Rubber Grommet Manufacturer India | Margo Rubber", to: "Custom Rubber Grommet Manufacturer India | Margo" },
      { path: "h1", from: "Custom Rubber Grommets, Manufactured in India", to: "Custom Rubber Grommet Manufacturer in India" },
      { path: "h1Accent", from: "Manufactured in India", to: "Manufacturer in India" },
      {
        path: "intro",
        from: "Margo Rubber Products moulds cable and panel pass-through grommets at its ISO 9001:2015 certified plant in Nashik, India — open, blind, multi-hole, oval and bulkhead configurations from 6 mm panel hole upward, cut to print above that. Any of our eight compounds, at any size in the range.",
        to: "Margo Rubber Products moulds cable and panel pass-through grommets in Nashik, India: open, blind, multi-hole, oval and bulkhead types from a 6 mm panel hole upward, in eight compounds. A 6–12 mm hole takes a 1.0–1.6 mm panel; 25–50 mm takes 1.6–3.0 mm. Holes above 50 mm and bulkhead grommets are cut to print. The plant is ISO 9001:2015 certified.",
      },
    ],
    addFaqs: [
      MOQ,
      {
        q: "How do I measure for a grommet?",
        a: "Give us the panel hole, the panel thickness and the bore you need for the cable. Measure the sheet, not only the hole: the groove width equals the panel thickness.",
      },
      {
        q: "Which grommet material suits oil or outdoor use?",
        a: "NBR for the oil side. Neoprene where weather, ozone and moderate oil act together. AEM where heat, oil and ozone act together.",
      },
    ],
  },

  /* ── Ticket 8 ─────────────────────────────────────────────────────────── */
  "industriesHub-industries": {
    set: [{
      path: "intro",
      from: "Precision moulded and extruded rubber components, manufactured in Nashik, India, supplied to demanding sectors across thirteen core industries. The moulded line is ISO 9001:2015 certified.",
      to: "Margo Rubber Products makes moulded and extruded rubber parts in Nashik, India, for thirteen core industries, from automotive, mining and pumps to medical devices, food and energy storage. We work from your drawing. The moulded line is ISO 9001:2015 certified.",
    }],
  },
  "industry-agriculture": {
    set: [{
      path: "intro",
      from: "Weather- and UV-resistant rubber components for farm equipment and irrigation systems, moulded to your drawing at our ISO 9001:2015 facility in Nashik, India.",
      to: "Margo Rubber Products moulds weather- and UV-resistant rubber parts for farm equipment and irrigation systems in Nashik, India. The range covers bushes, anti-vibration mounts, bellows and boots, diaphragms, gaskets, O-rings and oil seals. Parts are moulded to your drawing at our ISO 9001:2015 facility.",
    }],
  },
  "industry-electrical-electronics": {
    set: [{
      path: "intro",
      from: "Sealing and insulating rubber for enclosures, connectors and cable management, moulded to your drawing at our ISO 9001:2015 facility in Nashik, India.",
      to: "Margo Rubber Products makes sealing and insulating rubber for enclosures, connectors and cable management in Nashik, India. The range covers grommets, enclosure gaskets, pads and caps, sponge and foam rubber, and extruded profiles. Parts are made to your drawing at our ISO 9001:2015 facility.",
    }],
  },
  "industry-hvac": {
    set: [{
      path: "intro",
      from: "Gaskets, grommets and vibration isolators for heating, cooling, ventilation and refrigeration equipment, moulded to your drawing at our ISO 9001:2015 facility in Nashik, India.",
      to: "Margo Rubber Products makes rubber parts for heating, cooling, ventilation and refrigeration equipment in Nashik, India. The range covers anti-vibration mounts, grommets, gaskets, sponge and foam rubber, extruded profiles and O-rings. Parts are made to your drawing at our ISO 9001:2015 facility.",
    }],
  },
  "industry-oil-gas": {
    set: [{
      path: "intro",
      from: "FKM, NBR and EPDM sealing components for upstream, petrochemical and desalination service, manufactured to your drawing at our ISO 9001:2015 facility in Nashik, India.",
      to: "Margo Rubber Products makes FKM, NBR and EPDM sealing parts for upstream, petrochemical and desalination service in Nashik, India. The range covers O-rings, oil seals, gaskets, bellows, diaphragms and dynamic seals for valves, pumps, compressors and flanges. Parts are made to your drawing at our ISO 9001:2015 facility.",
    }],
  },
  "industry-pumps-valves": {
    set: [{
      path: "intro",
      from: "Precision sealing components that keep fluid-handling systems leak-free — flange gaskets, shaft seals, O-rings and diaphragms moulded to your drawing at our ISO 9001:2015 facility in Nashik, India.",
      to: "Margo Rubber Products makes sealing parts for pumps and valves in Nashik, India: flange gaskets, shaft seals, O-rings, diaphragms, bellows and extruded cord. They go into centrifugal pumps, diaphragm and peristaltic pumps, and valve bodies and seats. Parts are moulded to your drawing at our ISO 9001:2015 facility.",
    }],
  },
};
// /industries/water-fluid-management: ticket 3 changes it; its ticket 8 paragraph too.
DOCS["industry-water-fluid-management"].set!.push({
  path: "intro",
  from: "EPDM seals, gaskets and rubber lining for treatment, distribution and pump equipment, produced to your drawing at our ISO 9001:2015 facility in Nashik, India.",
  to: "Margo Rubber Products makes EPDM seals, gaskets and rubber lining for water treatment, distribution and pump equipment in Nashik, India. The range also covers O-rings, diaphragms, bellows and extruded profiles. Parts are made to your drawing at our ISO 9001:2015 facility.",
});

const slugKey = (q: string) => q.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40);
const short = (v: unknown) => { const s = typeof v === "string" ? v : JSON.stringify(v); return s.length > 110 ? `${s.slice(0, 107)}…` : s; };

let n = 0, manual = 0;
for (const [id, doc] of Object.entries(DOCS)) {
  const docs = await client.fetch<{ _id: string; _rev: string }[]>(`*[_id in [$id, "drafts." + $id]]{_id,_rev}`, { id });
  if (!docs.some((d) => d._id === id)) { manual++; console.log("CHECK BY HAND not found:", id); continue; }
  for (const d of docs) {
    const set: Record<string, unknown> = {};
    for (const { path, from, to } of doc.set ?? []) {
      const got = (await client.fetch(`*[_id == $id][0]{"v": ${path}}`, { id: d._id }))?.v;
      const cur = path.includes("_key") && Array.isArray(got) && got.length === 1 ? got[0] : got;
      if (JSON.stringify(cur) === JSON.stringify(to)) { console.log("already", d._id, path); continue; }
      if (JSON.stringify(cur ?? null) !== JSON.stringify(from)) { manual++; console.log("CHECK BY HAND", d._id, path, "\n    now:", short(cur)); continue; }
      set[path] = to; n++;
      console.log(`${d._id} · ${path}\n    ${short(from)}\n  → ${short(to)}`);
    }
    const unset: string[] = [];
    for (const { path, check } of doc.unset ?? []) {
      const got = (await client.fetch(`*[_id == $id][0]{"v": ${path}}`, { id: d._id }))?.v;
      const cur = Array.isArray(got) ? got[0] : got;
      if (cur == null) { console.log("already gone", d._id, path); continue; }
      if (!JSON.stringify(cur).includes(check)) { manual++; console.log("CHECK BY HAND", d._id, path, "does not hold", check); continue; }
      unset.push(path); n++;
      console.log(`${d._id} · unset ${path}`);
    }
    const now = await client.fetch<{ faqs?: { q: string }[]; res?: string[] }>(`*[_id == $id][0]{"faqs": faqs[]{q}, "res": related.resources}`, { id: d._id });
    const have = new Set((now.faqs ?? []).map((f) => f.q.trim().toLowerCase()));
    const add = (doc.addFaqs ?? []).filter((f) => !have.has(f.q.toLowerCase()));
    for (const f of add) { n++; console.log(`${d._id} · faqs + "${f.q}"`); }
    if (doc.addResource && !(now.res ?? []).includes(doc.addResource)) {
      set["related.resources"] = [...(now.res ?? []), doc.addResource]; n++;
      console.log(`${d._id} · related.resources + ${doc.addResource}`);
    }
    if (!write || (!Object.keys(set).length && !add.length && !unset.length)) continue;
    let p = client.patch(d._id).ifRevisionId(d._rev).setIfMissing({ faqs: [] });
    if (Object.keys(set).length) p = p.set(set);
    if (unset.length) p = p.unset(unset);
    if (add.length) p = p.append("faqs", add.map((f) => ({ _key: slugKey(f.q), _type: "faq", ...f })));
    await p.commit();
  }
}
console.log(`${n} change(s) ${write ? "WRITTEN" : "to write (dry run)"}${manual ? `, ${manual} to check by hand` : ""}`);
