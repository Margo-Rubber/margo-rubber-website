import { getResourcePage } from "@/lib/resource-source";
import { guideTables } from "@/components/blocks/Prose";
import { SITE_URL } from "@/lib/seo";
import { isIndexable } from "@/lib/build-mode";

/**
 * /resources/<slug>/table-<n>.csv — one guide table as CSV (3rd Shade
 * ticket P03).
 *
 * The same rows the page renders, from the same document, numbered the same
 * way (guideTables), so the CSV can never drift from the table it sits under.
 * The first lines name the table and its source page, so a copied file still
 * says where it came from.
 */

/** RFC 4180: quote a cell when it holds a comma, a quote or a line break. */
const cell = (v: string) => (/[",\r\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v);
const line = (cells: string[]) => cells.map(cell).join(",");

export async function GET(
  _req: Request,
  ctx: RouteContext<"/resources/[slug]/[table]">,
) {
  const { slug, table } = await ctx.params;
  const m = /^table-(\d+)\.csv$/.exec(table);
  const page = m ? await getResourcePage(slug) : null;
  const t = page?.prose ? guideTables(page.prose).find((x) => x.n === Number(m![1])) : undefined;
  if (!page || !t) return new Response("Not found", { status: 404 });

  const url = `${SITE_URL}/resources/${slug}#table-${t.n}`;
  const body = [
    line([`Table ${t.n}${t.caption ? `. ${t.caption}` : ""}`]),
    line([`Source: ${page.frontmatter.h1}, Margo Rubber Products, ${url}`]),
    "",
    line(t.columns),
    ...t.rows.map(line),
  ].join("\r\n");

  return new Response(body + "\r\n", {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `inline; filename="margo-${slug}-table-${t.n}.csv"`,
      // The page is the canonical home of the data; the file is not a
      // search result of its own. Unpublished guides stay out entirely.
      "X-Robots-Tag": isIndexable(page.frontmatter.status) ? "noindex" : "noindex, nofollow",
      Link: `<${SITE_URL}/resources/${slug}>; rel="canonical"`,
    },
  });
}
