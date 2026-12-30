/**
 * MIGRATION — 3rd Shade developer handover, 29 Dec 2026: the form changes
 * that need the new site code first. RUN ONLY AFTER branch
 * seo/change-plan-dec-2026 is deployed to production.
 *
 *   node --experimental-strip-types --env-file=.env.local scripts/migrations/2026-12-30-handover-forms-after-deploy.mts [--write]
 *
 * Why it waits: the live code renders any select on the /products form as
 * the product list (a "material" field would show products) and makes every
 * field but phone and quantity required; the live upload refuses STEP and
 * IGES files; and the live consent code does not yet send ad measurement.
 * Each line below would say something the old code does not do.
 *
 * Fix 6   The /products quote form (and so every product and industry page
 *         form): name and work email required, nothing else; country and
 *         material added; "With country code" and "e.g. 50,000 pieces".
 * Fix 2   Upload hints name DXF, STEP and IGES.
 * Fix 3/4 Privacy Policy: ad measurement, and the ad click id and campaign
 *         tags carried into the lead email.
 * Tkt 6   Four links in hero intros that print plain text on the live code:
 *         /products, /export, the EPDM gasket and silicone oil seal pages.
 *
 * Exact current values only, ifRevisionId, drafts too.
 */
import { createClient } from "@sanity/client";
const write = process.argv.includes("--write");
const token = process.env.SANITY_WRITE_TOKEN;
if (!token) throw new Error("SANITY_WRITE_TOKEN is not set — run with --env-file=.env.local");
const client = createClient({ projectId: "jyg2beas", dataset: "production", apiVersion: "2024-01-01", token, useCdn: false, perspective: "raw" });

const HINT = "PDF, DWG, DXF, STEP, IGES or image, max 10MB";
const f = (key: string, name: string, label: string, placeholder: string, type: string, full = false) => ({ _key: key, name, label, placeholder, type, full });

type Change = { path: string; from: unknown; to: unknown };
const DOCS: Record<string, Change[]> = {
  "productsHub-products": [
    {
      path: "quote.fields",
      from: "products_quote_fields_0,products_quote_fields_1,products_quote_fields_2,products_quote_fields_3,products_quote_fields_4,products_quote_fields_5,products_quote_fields_6",
      to: [
        f("products_quote_fields_0", "name", "FULL NAME *", "Your name", "text"),
        f("products_quote_fields_2", "email", "WORK EMAIL *", "you@company.com", "email"),
        f("products_quote_fields_1", "company", "COMPANY", "Company name", "text"),
        f("products_quote_fields_country", "country", "COUNTRY", "India", "text"),
        f("products_quote_fields_3", "phone", "PHONE", "With country code", "tel"),
        f("products_quote_fields_5", "quantity", "QUANTITY PER YEAR", "e.g. 50,000 pieces", "text"),
        f("products_quote_fields_4", "product", "PRODUCT OF INTEREST", "Select product", "select"),
        f("products_quote_fields_material", "material", "MATERIAL", "Not sure, please advise", "select"),
        f("products_quote_fields_6", "message", "MESSAGE", "What it touches, working temperature, hardness, delivery city or port", "textarea", true),
      ],
    },
    { path: "quote.attachHint", from: "PDF, DWG or image, max 10MB", to: HINT },
    // Ticket 6: the hub hero draws links only with the new code (HubHero).
    { path: "intro", from: "Margo Rubber Products moulds and extrudes sixteen lines of precision rubber components in Nashik, India — O-rings, oil seals, dynamic seals, rubber bushes, grommets, support pads, gaskets, diaphragms, rubber profiles and cords. The moulded line is ISO 9001:2015 certified. Compound, hardness and dimensions set from your drawing or a physical sample.", to: "Margo Rubber Products moulds and extrudes sixteen lines of precision rubber components in Nashik, India — O-rings, oil seals, dynamic seals, rubber bushes, grommets, support pads, gaskets, diaphragms, rubber profiles and cords. The moulded line is ISO 9001:2015 certified. Compound, hardness and dimensions set from your drawing or a physical sample. Margo is a [rubber parts manufacturer and exporter](/) in Nashik, India." },
  ],
  "exportPage-export": [
    // Ticket 6: ExportHero draws links only with the new code.
    { path: "hero.intro", from: "Margo Rubber Products exports moulded and extruded parts from Nashik, India, to Australia, the UK, the UAE, Saudi Arabia, Malaysia, the USA, Singapore, Kenya and Tanzania. We ship Terms: FOB Nhava Sheva or CIF; EXW, DAP by agreement. MOQ: 10,000 per part number, per compound. Every shipment carries a commercial invoice, packing list, certificate of origin and inspection release report. The moulded line is ISO 9001:2015 certified. The lanes below set out duty treatment, certificates, transit time and port.", to: "Margo Rubber Products exports moulded and extruded parts from Nashik, India, to Australia, the UK, the UAE, Saudi Arabia, Malaysia, the USA, Singapore, Kenya and Tanzania. We ship Terms: FOB Nhava Sheva or CIF; EXW, DAP by agreement. MOQ: 10,000 per part number, per compound. Every shipment carries a commercial invoice, packing list, certificate of origin and inspection release report. The moulded line is ISO 9001:2015 certified. The lanes below set out duty treatment, certificates, transit time and port. Read more about Margo as a [rubber parts manufacturer in Nashik](/)." },
  ],
  "sku-gaskets--epdm": [
    // Ticket 6: SkuHero draws links only with the new code.
    { path: "intro", from: "EPDM gaskets for weather, steam and water service — −40 to +140\u00a0°C, with the ozone and UV resistance general-purpose rubber does not have. Moulded or die-cut to your drawing, or to ASME B16.21, AWWA C111 and EN 681-1 dimensions, at our plant in Nashik.", to: "EPDM gaskets for weather, steam and water service — −40 to +140\u00a0°C, with the ozone and UV resistance general-purpose rubber does not have. Moulded or die-cut to your drawing, or to ASME B16.21, AWWA C111 and EN 681-1 dimensions, at our plant in Nashik. For hygienic pipework with hot water, steam and CIP, see our [EPDM tri-clamp gaskets](/products/gaskets/sanitary-tri-clamp-gaskets)." },
  ],
  "sku-oil-seals--silicone": [
    { path: "intro", from: "Silicone rotary shaft seals for high-temperature service — −60 to +220\u00a0°C, the widest range we mix. Made to DIN 3760 and ISO 6194 sizes. Specify silicone only where temperature rules out nitrile and FKM, and the shaft turns slowly: silicone abrades, so lip life is shorter. Not for mineral oil.", to: "Silicone rotary shaft seals for high-temperature service — −60 to +220\u00a0°C, the widest range we mix. Made to DIN 3760 and ISO 6194 sizes. Specify silicone only where temperature rules out nitrile and FKM, and the shaft turns slowly: silicone abrades, so lip life is shorter. Not for mineral oil. For hygienic pipework that runs dry heat, see our [silicone tri-clamp gaskets](/products/gaskets/sanitary-tri-clamp-gaskets)." },
  ],
  "homePage-home": [{ path: "cta.uploadHint", from: "PDF, DWG or image, max 10MB", to: HINT }],
  "contactPage-contact": [{ path: "quote.attachHint", from: "PDF, DWG, DXF or image, max 10MB", to: HINT }],
  "legal-privacy-policy": [
    {
      path: 'sections[_key=="cookies-tracking"].blocks[_key=="p-3"].text',
      from: "We do not use advertising cookies or cross-site tracking, and we do not run remarketing pixels on this website.",
      to: "With your consent we also use cookies for ad measurement: they tell us which of our adverts led to an enquiry. We do not use personalised advertising.",
    },
    {
      path: 'sections[_key=="cookies-tracking"].blocks[_key=="507a950c8fa0"].text',
      from: "We use two analytics tools to understand how visitors use this website so we can improve it: Google Analytics 4 (Google LLC) and Microsoft Clarity (Microsoft Corporation). We do not use advertising, remarketing or social-media tracking cookies.",
      to: "We use Google Analytics 4 (Google LLC) and Microsoft Clarity (Microsoft Corporation) to understand how visitors use this website so we can improve it, and Google Analytics, Google Ads and the Meta Pixel (Meta Platforms) to measure which of our adverts lead to enquiries (analytics and ad measurement). Ad personalisation stays switched off. If you decline in the cookie banner, none of these set cookies.",
    },
    {
      path: 'sections[_key=="information-we-collect"].blocks[_key=="p-3"].text',
      from: "When you browse the site we collect IP address, browser type and version, device and operating system, pages visited, time spent, referral source and clickstream data. This is used to keep the site working and to understand which pages are useful.",
      to: "When you browse the site we collect IP address, browser type and version, device and operating system, pages visited, time spent, referral source and clickstream data. This is used to keep the site working and to understand which pages are useful. If you arrive from one of our adverts, the advert's click identifier and campaign tags in the web address (such as gclid and utm_campaign) are kept in your browser for the visit and sent with your enquiry if you send one, so we know which advert produced it.",
    },
  ],
};

const short = (v: unknown) => { const s = typeof v === "string" ? v : JSON.stringify(v); return s.length > 110 ? `${s.slice(0, 107)}…` : s; };
let n = 0, manual = 0;
for (const [id, changes] of Object.entries(DOCS)) {
  const docs = await client.fetch<{ _id: string; _rev: string }[]>(`*[_id in [$id, "drafts." + $id]]{_id,_rev}`, { id });
  for (const d of docs) {
    const set: Record<string, unknown> = {};
    for (const { path, from, to } of changes) {
      let cur = (await client.fetch(`*[_id == $id][0]{"v": ${path}}`, { id: d._id }))?.v;
      if (path.includes("_key") && Array.isArray(cur) && cur.length === 1) cur = cur[0];
      // An array of fields is matched by its keys, in order.
      const now = path === "quote.fields" && Array.isArray(cur) ? cur.map((x: { _key: string }) => x._key).join(",") : cur;
      const target = path === "quote.fields" ? (to as { _key: string }[]).map((x) => x._key).join(",") : to;
      if (JSON.stringify(now) === JSON.stringify(target)) { console.log("already", d._id, path); continue; }
      if (JSON.stringify(now ?? null) !== JSON.stringify(from)) { manual++; console.log("CHECK BY HAND", d._id, path, "\n    now:", short(now)); continue; }
      set[path] = to; n++;
      console.log(`${d._id} · ${path}\n    ${short(cur)}\n  → ${short(to)}`);
    }
    if (write && Object.keys(set).length) await client.patch(d._id).ifRevisionId(d._rev).set(set).commit();
  }
}
console.log(`${n} change(s) ${write ? "WRITTEN" : "to write (dry run)"}${manual ? `, ${manual} to check by hand` : ""}`);
