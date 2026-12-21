/**
 * Ordering and quality questions: the ones every part answers the same way.
 *
 * The 11 Dec 2026 re-audit found these repeated word for word on up to 33
 * product pages, in the accordion and in each page's FAQPage schema. Repeated
 * Q&A dilutes every page and gives answer engines nothing part-specific, so
 * they now live once, on /faq, and product pages link there instead.
 *
 * ORDERING_FAQS is what /faq shows. isOrderingFaq() recognises the stored
 * copies (in the CMS and in the .mdx files) so product and category pages
 * drop them at render time, from the page and the schema alike. A part's own
 * questions, including part-specific test-report answers, are kept.
 */

/** The day /faq last changed: its <lastmod> in the sitemap. Set it with a content edit. */
export const FAQ_UPDATED = "2026-12-21";

export const ORDERING_FAQS: readonly { q: string; a: string }[] = [
  {
    q: "What is the minimum order quantity?",
    a: "We supply in bulk. The minimum run is 10,000 pieces per part number, per compound, or quoted against the part where geometry or tooling makes that unrealistic. Prototype and first-article lots sit outside the minimum.",
  },
  {
    q: "Can you match a competitor specification or reverse-engineer an existing part?",
    a: "Yes. Send the physical sample or the drawing and we will produce a dimensioned drawing and confirm compound selection before tooling. A worn part measures smaller than it was made, so we dimension to the original intent, not to the wear, and confirm with you first.",
  },
  {
    q: "What file formats do you accept for drawings?",
    a: "PDF, DWG, DXF and STEP. A dimensioned 2D drawing with tolerances is enough to quote; a 3D model helps with tooling. If you only have a sample, send the sample and we will produce the drawing.",
  },
  {
    q: "Do you provide material test reports with each shipment?",
    a: "Yes. Material test reports, dimensional inspection sheets and a certificate of conformance ship with every consignment, and batch records are retained per shipment. Hardness, tensile to ASTM D412 and compression set to ASTM D395 Method B are tested in-house.",
  },
  {
    q: "What are your payment and delivery terms for international orders?",
    a: "TT and LC, agreed per order. Ex-works Nashik or FOB Nhava Sheva, with sea and air freight via established forwarders. The commercial invoice, packing list and certificate of origin (Nashik Chamber of Commerce) travel with every consignment.",
  },
];

/** The stored wordings of the questions above, as the audit found them. */
const STORED = new Set(
  [
    "What is the minimum order quantity for this part?",
    "Can you match a competitor specification or reverse-engineer an existing part?",
    "What file formats do you accept for drawings?",
    "Do you provide material test reports with each shipment?",
    "What are your payment and delivery terms for international orders?",
    "What are your payment and delivery terms for export orders?",
  ].map(norm),
);

function norm(q: string): string {
  return q.trim().toLowerCase().replace(/\s+/g, " ");
}

export function isOrderingFaq(q: string): boolean {
  return STORED.has(norm(q));
}

/** A page's own questions, without the shared ordering ones. */
export function ownFaqs<T extends { q: string }>(items: readonly T[]): T[] {
  return items.filter((f) => !isOrderingFaq(f.q));
}

export const FAQ_PATH = "/faq";
