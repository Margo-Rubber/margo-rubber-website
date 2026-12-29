import { getResourcePage } from "@/lib/resource-source";
import { guideTables } from "@/components/blocks/Prose";
import { mdxGuideTables } from "@/lib/content";
import { SITE_URL } from "@/lib/seo";
import { isIndexable } from "@/lib/build-mode";
import { AS568_COLUMNS, AS568_CSV, AS568_GUIDE, AS568_ROWS } from "@/content/as568";

/**
 * /resources/<slug>/table-<n>.csv — one guide table as CSV (3rd Shade
 * ticket P03).
 *
 * The same rows the page renders, from the same document, numbered the same
 * way (guideTables), so the CSV can never drift from the table it sits under.
 * The first lines name the table and its source page, so a copied file still
 * says where it came from.
 *
 * The size chart guide has one more: the full AS568 table, which lives in
 * code (src/content/as568.ts) rather than in the guide's text.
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
  const as568 = slug === AS568_GUIDE && table === AS568_CSV;
  const page = m || as568 ? await getResourcePage(slug) : null;
  // A CMS guide's tables come from its portable text; a file-based guide's
  // from the markdown tables in its .mdx (change plan ticket 10).
  const numbered = m && page
    ? (page.prose ? guideTables(page.prose) : mdxGuideTables("resources", slug)).find((x) => x.n === Number(m[1]))
    : undefined;
  const t = as568
    ? { id: "as568-sizes", title: `AS568 O-ring sizes: all ${AS568_ROWS.length}`, columns: AS568_COLUMNS, rows: AS568_ROWS }
    : numbered && {
        id: `table-${numbered.n}`,
        title: `Table ${numbered.n}${numbered.caption ? `. ${numbered.caption}` : ""}`,
        columns: numbered.columns,
        rows: numbered.rows,
      };
  if (!page || !t) return new Response("Not found", { status: 404 });

  const url = `${SITE_URL}/resources/${slug}#${t.id}`;
  const body = [
    line([t.title]),
    line([`Source: ${page.frontmatter.h1}, Margo Rubber Products, ${url}`]),
    "",
    line(t.columns),
    ...t.rows.map(line),
  ].join("\r\n");

  return new Response(body + "\r\n", {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `inline; filename="margo-${as568 ? AS568_CSV : `${slug}-${t.id}.csv`}"`,
      // The page is the canonical home of the data; the file is not a
      // search result of its own. Unpublished guides stay out entirely.
      "X-Robots-Tag": isIndexable(page.frontmatter.status) ? "noindex" : "noindex, nofollow",
      Link: `<${SITE_URL}/resources/${slug}>; rel="canonical"`,
    },
  });
}
