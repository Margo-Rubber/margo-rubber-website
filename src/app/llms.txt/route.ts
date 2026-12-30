import { cacheTag } from "next/cache";
import { groq } from "next-sanity";
import { client } from "../../../sanity/client";
import { getSiteSettings } from "@/lib/settings";
import { SITE_URL } from "@/lib/seo";
import { isIndexable } from "@/lib/build-mode";
import { pathFor } from "@/lib/published-paths";
import { FAQ_PATH } from "@/content/ordering-faqs";
import { CUSTOM_PARTS_PATH, CUSTOM_PARTS_SUMMARY, CUSTOM_PARTS_TITLE } from "@/content/custom-parts";
import { getAllSlugs, getFrontmatter } from "@/lib/content";
import { pageTag } from "@/lib/page-source";
import { productTag } from "@/lib/product-source";
import { industryTag } from "@/lib/industry-source";
import { resourceTag } from "@/lib/resource-source";
import { legalTag } from "@/lib/legal-source";
import { COLLECTIONS_FOR_PAGES } from "@/lib/page-types";
import { LANDINGS } from "@/content/industry-landings";

/**
 * /llms.txt
 *
 * A plain-text summary of the site for language models.
 *
 * Built from the SAME Sanity documents the pages render, never from the old
 * .mdx seed files — those still carried pre-launch copy (a 500-piece
 * minimum, ASME B16.20 for rubber gaskets, a compound "spotlight"), and this
 * file repeated it to every AI crawler (ticket T04). Titles and descriptions
 * are each page's own search-listing title and description, so an edit in
 * Studio reaches this file on the next publish.
 *
 * Only published pages are listed, exactly as in the sitemap.
 */

type Row = {
  _type: string;
  slug: string;
  status: string;
  category?: string;
  navLabel?: string;
  h1?: string;
  title?: string;
  description?: string;
};

/** The marketing pages (home, About, Contact…) by their Sanity type. */
const PAGE_TYPES = [...new Set(Object.values(COLLECTIONS_FOR_PAGES).map((p) => p.type))];

const query = groq`
  *[_type in $types && defined(slug.current) && !(_id in path("drafts.**"))]{
    _type, "slug": slug.current, status, category, navLabel, h1,
    "title": seo.title, "description": seo.description
  }
`;

async function listedPages(): Promise<Row[]> {
  "use cache";
  cacheTag(pageTag(), productTag(), industryTag(), resourceTag(), legalTag());
  const types = ["productCategory", "sku", "industry", "resource", "legal", ...PAGE_TYPES];
  const rows: Row[] = await client.fetch<Row[]>(query, { types }).catch(() => [] as Row[]);

  // Files the CMS does not know about yet answer for themselves — the same
  // fallback the sitemaps use (lib/published.ts), so a page held in an .mdx
  // file (the Oct 2026 release, before migration) is listed in both.
  const seen = new Set(rows.map((r) => `${r._type}:${r.slug}`));
  const files: { collection: "products" | "industries" | "resources" | "skus" | "legal"; type: string }[] = [
    { collection: "products", type: "productCategory" },
    { collection: "skus", type: "sku" },
    { collection: "industries", type: "industry" },
    { collection: "resources", type: "resource" },
    { collection: "legal", type: "legal" },
  ];
  for (const { collection, type } of files) {
    for (const file of getAllSlugs(collection)) {
      const [category, part] = type === "sku" ? file.split("--") : [undefined, file];
      const slug = part ?? file;
      if (seen.has(`${type}:${slug}`) || seen.has(`${type}:${file}`)) continue;
      const fm = getFrontmatter(collection, file) as {
        status: string; navLabel?: string; h1?: string; seo: { title: string; description: string };
      };
      rows.push({
        _type: type, slug, status: fm.status, category, navLabel: fm.navLabel, h1: fm.h1,
        title: fm.seo.title, description: fm.seo.description,
      });
    }
  }
  return rows;
}

const clean = (s?: string) => (s ?? "").replace(/\s*\|\s*Margo.*$/i, "").trim();

function section(heading: string, rows: Row[]): string | null {
  const lines = rows
    .map((r) => ({ r, path: isIndexable(r.status) ? pathFor(r) : null }))
    .filter((x): x is { r: Row; path: string } => !!x.path)
    .sort((a, b) => a.path.localeCompare(b.path))
    .map(({ r, path }) => {
      const name = clean(r.title) || r.navLabel || r.h1 || r.slug;
      return `- [${name}](${SITE_URL}${path})${r.description ? `: ${r.description}` : ""}`;
    });
  return lines.length ? `## ${heading}\n\n${lines.join("\n")}` : null;
}

/**
 * The industry landing pages (/industries/automotive/rubber-bushes and the
 * rest) live in code, not the CMS, and were missing from this file: 92 of
 * 102 pages listed (change plan ticket 11, 28 Dec 2026). Each goes under its
 * industry's own line, with its own search title and description.
 */
function withLandings(industries: string | null): string | null {
  const lines = (industries ?? "## Industries\n").split("\n");
  for (const [industry, landings] of Object.entries(LANDINGS)) {
    const extra = landings
      .filter((l) => isIndexable(l.status))
      .map((l) => `- [${clean(l.seo.title)}](${SITE_URL}/industries/${industry}/${l.slug}): ${l.seo.description}`);
    const at = lines.findIndex((x) => x.includes(`(${SITE_URL}/industries/${industry})`));
    if (at === -1) lines.push(...extra);
    else lines.splice(at + 1, 0, ...extra);
  }
  return lines.some((x) => x.startsWith("- ")) ? lines.join("\n") : null;
}

export async function GET() {
  const [{ entity, commercial, certifications }, rows] = await Promise.all([
    getSiteSettings(),
    listedPages(),
  ]);
  const of = (t: string) => rows.filter((r) => r._type === t);
  // Home, About, Contact and the other main pages were missing until the
  // 2 Nov GEO audit (P4) counted 14 published pages absent from this file.
  const main = rows.filter((r) => PAGE_TYPES.includes(r._type));

  const parts: (string | null)[] = [
    `# ${entity.legalName}`,
    "",
    // Two sentences on purpose: the certificate covers moulded components
    // only, so it is never stated in the same sentence as extrusion (T03).
    `> Manufacturer of precision moulded and extruded rubber components, made to drawing in ${entity.address.locality}, ${entity.address.region}, India, and supplied to OEMs directly from the factory. Quality system certified to ${certifications.line.split(" · ")[0]} for moulded rubber components.`,
    "",
    "## Company",
    "",
    [
      `- Location: ${entity.address.locality}, ${entity.address.region}, India`,
      `- Certification: ${certifications.line} (scope: moulded rubber components)`,
      `- Minimum run: ${commercial.minimumRunMoulded}`,
      `- Quotation: ${commercial.quotation}; acknowledgement ${commercial.acknowledgement}`,
      `- Incoterms: ${commercial.incoterms}`,
      `- Terms: ${commercial.terms}`,
      `- Contact: ${entity.email} · ${entity.phone} · ${entity.hours}`,
    ].join("\n"),
    "",
    section("Main pages", main),
    "",
    // /faq lives in code, not the CMS (src/content/ordering-faqs.ts).
    `## Buyer questions\n\n- [Ordering and quality questions](${SITE_URL}${FAQ_PATH}): minimum order, drawing formats, reverse-engineering, test reports and export payment terms, answered once for every part.`,
    "",
    // /press lives in code too (src/app/(site)/press/page.tsx, ticket P01).
    `## Press\n\n- [Press and media](${SITE_URL}/press): company fact sheet, boilerplate, logo files and the press contact.`,
    "",
    // The custom moulded parts page lives in code (handover fix 1).
    `## Custom moulded parts\n\n- [${CUSTOM_PARTS_TITLE}](${SITE_URL}${CUSTOM_PARTS_PATH}): ${CUSTOM_PARTS_SUMMARY}`,
    "",
    section("Product lines", of("productCategory")),
    "",
    section("Parts", of("sku")),
    "",
    withLandings(section("Industries", of("industry"))),
    "",
    section("Technical guides", of("resource")),
    "",
    section("Legal", of("legal")),
    "",
    "## Notes",
    "",
    "- Figures above are the manufacturer's own and are the single source used across this site.",
    "- Only published pages are listed.",
    "",
    // Ownership proof for agentwebmap.com (an llms.txt directory), added
    // 23 Nov 2026 so Margo can manage its listing there. Must stay verbatim.
    "AgentWebMap verification: awm_2aaaaa2f9e7f7e832e275e0c372eb7c976e29788e0c5c9b2",
  ];

  const body = parts
    .filter((p) => p !== null)
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trimEnd();

  return new Response(body + "\n", {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=0, must-revalidate",
    },
  });
}
