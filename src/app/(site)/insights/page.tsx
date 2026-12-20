import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { pageGraph } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { trail } from "@/lib/breadcrumbs";
import { Container } from "@/components/ui/Section";
import { INSIGHTS, INSIGHTS_INDEXABLE } from "@/content/press";

/**
 * /insights — coverage of Margo and the articles Margo has written for
 * other publications (3rd Shade ticket P08, 18 Nov 2026).
 *
 * Each entry is a short summary in our own words with a link to the
 * original, which stays the canonical home of the piece: this page indexes
 * them, it never republishes them. Entries live in src/content/press.ts.
 *
 * While the list is empty the page says so and is noindex, and it is left
 * out of the sitemap (src/app/sitemap.ts) — an indexed page with nothing on
 * it is the thin-content failure the rest of the site is built to avoid.
 * The first entry makes it indexable with no other change.
 */

const SEO = {
  status: INSIGHTS_INDEXABLE ? ("published" as const) : ("draft" as const),
  seo: {
    title: "Insights: Press & Articles | Margo Rubber Products",
    description:
      "Press coverage of Margo Rubber Products and articles by our engineers in trade publications, each linked to the original.",
  },
};

export async function generateMetadata() {
  return buildMetadata(SEO, "/insights");
}

const KIND_LABEL = { press: "In the press", article: "Article by Margo" } as const;

function longDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  const months = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  return `${d} ${months[m - 1]} ${y}`;
}

export default async function InsightsPage() {
  const crumbs = trail(["Insights", "/insights"]);
  const items = [...INSIGHTS].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <article className="bg-canvas">
      <JsonLd
        status={SEO.status}
        graph={await pageGraph({
          type: "CollectionPage",
          path: "/insights",
          name: SEO.seo.title,
          description: SEO.seo.description,
          crumbs,
        })}
      />

      <header className="hero-offset pb-12">
        <Container>
          <Breadcrumb items={crumbs} />
          <p className="text-eyebrow text-accent-400 mt-8 font-mono uppercase">Insights</p>
          <h1 className="text-display-2 mt-4 max-w-[24ch]">Margo in the press and in print</h1>
          <p className="text-ink-3 mt-6 max-w-[60ch] leading-relaxed">
            Coverage of Margo Rubber Products and the articles our team has written for trade publications.
            Each summary links to the original, where the full piece lives.
          </p>
        </Container>
      </header>

      <Container className="pb-20">
        {items.length ? (
          <ol className="grid max-w-[68ch] gap-5">
            {items.map((it) => (
              <li key={it.url} className="rounded-card border-line border bg-[#0B0D10] p-6">
                <p className="text-eyebrow text-ink-4 font-mono uppercase">
                  {KIND_LABEL[it.kind]} · {it.outlet} · <time dateTime={it.date}>{longDate(it.date)}</time>
                </p>
                <h2 className="text-ink mt-3 text-lg font-semibold">
                  <a href={it.url} rel="noopener" target="_blank" className="hover:text-accent-400">
                    {it.title}
                  </a>
                </h2>
                <p className="text-ink-3 mt-3 text-sm leading-relaxed">{it.summary}</p>
                <p className="mt-4 text-sm">
                  <a href={it.url} rel="noopener" target="_blank" className="text-accent-400 underline-offset-4 hover:underline">
                    Read the original at {it.outlet} <span aria-hidden>↗</span>
                  </a>
                </p>
              </li>
            ))}
          </ol>
        ) : (
          <div className="rounded-card border-line border-l-accent-400 max-w-[68ch] border border-l-2 bg-[#0B0D10] p-7 md:p-9">
            <h2 className="text-ink text-lg font-semibold">Nothing listed yet</h2>
            <p className="text-ink-4 mt-3 text-sm leading-relaxed">
              Coverage and articles appear here once they are published. For our technical writing in the
              meantime, see the guides.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/resources" className="bg-accent-400 text-ink hover:opacity-90 rounded-cta inline-flex items-center px-6 py-3 text-sm font-semibold">
                Technical guides
              </Link>
              <Link href="/press" className="border-line-2 text-ink hover:border-accent-400/60 rounded-pill inline-flex items-center border px-6 py-3 text-sm font-semibold">
                Press &amp; media
              </Link>
            </div>
          </div>
        )}
      </Container>
    </article>
  );
}
