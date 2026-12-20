import { PortableText, type PortableTextComponents } from "next-sanity";
import Link from "next/link";
import { Img } from "@/components/ui/Img";

/**
 * LONG-FORM PROSE WRITTEN IN THE CMS
 *
 * The resource guides are the one place on this site with genuine article
 * content — 1,200 to 2,200 words of material engineering each. None of it is
 * written yet: all eight .mdx files carry a comment explaining that inventing
 * compound behaviour is the one thing this build will not do.
 *
 * That makes the guides the clearest case for the CMS on the whole site. The
 * prose has to be written by someone at Margo or a technical writer, and
 * asking that person to edit a Markdown file in a git repository is how a
 * guide never gets written. Here it is a text editor with headings and lists.
 *
 * The mapping below is deliberately narrow, and every omission is a decision:
 *
 *  · No H1. The page owns its H1 and a second one is an SEO fault an author
 *    should not be able to commit by choosing a dropdown value. H2 is the
 *    section level the guides are written at (content sheet 35).
 *  · Links go through next/link so internal navigation stays client-side, and
 *    anything leaving the site gets rel="noopener".
 *  · Images come from the registry by key, like every other image on the site,
 *    so alt text and intrinsic dimensions travel with them.
 *
 * Styling is inherited from `.prose-guide`, the same wrapper the compiled MDX
 * body used, so a guide written in Sanity and a guide written in MDX are
 * indistinguishable once rendered.
 */

/** A heading's fragment id, from its own text — the same rule the apply script uses to write the anchors. */
export function headingId(value: { children?: unknown[] } | undefined): string {
  const text = (value?.children ?? []).map((c) => (typeof (c as { text?: unknown }).text === "string" ? (c as { text: string }).text : "")).join("");
  return headingSlug(text);
}
export function headingSlug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[’'"“”]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** One numbered data table in a guide, as the page renders it and the CSV route serves it. */
export type GuideTable = { n: number; caption?: string; columns: string[]; rows: string[][] };

type RawBlock = {
  _type?: string;
  _key?: string;
  caption?: unknown;
  columns?: unknown;
  rows?: unknown;
  markDefs?: Array<{ _key?: string; _type?: string; href?: string }>;
  children?: Array<{ text?: string; marks?: string[] }>;
};

function tableOf(block: RawBlock): Omit<GuideTable, "n"> | null {
  if (block?._type !== "guideTable") return null;
  const columns = (Array.isArray(block.columns) ? block.columns : []).map(String);
  const rows = (Array.isArray(block.rows) ? block.rows : []).map((r) => String(r).split("|").map((c) => c.trim()));
  if (!columns.length || !rows.length) return null;
  return { caption: block.caption ? String(block.caption) : undefined, columns, rows };
}

/**
 * Every table in a guide body, numbered in reading order from 1 (3rd Shade
 * ticket P03). The number is the table's address: `#table-2` on the page and
 * `/resources/<slug>/table-2.csv` for its data, so another site can cite one
 * table rather than the whole guide.
 */
export function guideTables(value: unknown): GuideTable[] {
  if (!Array.isArray(value)) return [];
  const out: GuideTable[] = [];
  let heading: string | undefined;
  for (const block of value as (RawBlock & { style?: string })[]) {
    // A table with no caption of its own is captioned by the section it
    // sits in — the nearest heading above it.
    if (block?._type === "block" && /^h[2-4]$/.test(block.style ?? "")) {
      heading = (block.children ?? []).map((c) => c.text ?? "").join("").trim() || heading;
    }
    const t = tableOf(block);
    if (t) out.push({ n: out.length + 1, ...t, caption: t.caption ?? heading });
  }
  return out;
}

/**
 * The external sources a guide links to, in the order they first appear —
 * the "References" list under the article. Taken from the links the writer
 * already put in the prose, so the list never names a source the text does
 * not use.
 */
export function guideReferences(value: unknown): { href: string; label: string }[] {
  if (!Array.isArray(value)) return [];
  const seen = new Map<string, string>();
  for (const block of value as RawBlock[]) {
    if (block?._type !== "block") continue;
    for (const def of block.markDefs ?? []) {
      const href = String(def.href ?? "");
      if (def._type !== "link" || !/^https?:\/\//.test(href) || seen.has(href)) continue;
      const text = (block.children ?? [])
        .filter((c) => c.marks?.includes(def._key ?? ""))
        .map((c) => c.text ?? "")
        .join("")
        .trim();
      seen.set(href, text || href);
    }
  }
  return [...seen].map(([href, label]) => ({ href, label }));
}

const componentsFor = (slug?: string): PortableTextComponents => ({
  block: {
    normal: ({ children }) => <p>{children}</p>,
    // H2 is the section level the content sheets write the guides at; the
    // page keeps the one H1.
    // Each carries an id from its own words, so a list item lower down can
    // anchor back to it ("Items 2, 3 and 4 anchor back to sections 04, 05
    // and 08" — RES_02 §10).
    h2: ({ children, value }) => <h2 id={headingId(value)}>{children}</h2>,
    h3: ({ children }) => <h3>{children}</h3>,
    h4: ({ children }) => <h4>{children}</h4>,
    blockquote: ({ children }) => <blockquote>{children}</blockquote>,
  },

  list: {
    bullet: ({ children }) => <ul>{children}</ul>,
    number: ({ children }) => <ol>{children}</ol>,
  },

  marks: {
    strong: ({ children }) => <strong>{children}</strong>,
    em: ({ children }) => <em>{children}</em>,
    link: ({ value, children }) => {
      const href = String(value?.href ?? "");
      // Internal links use next/link; anything else is external and gets the
      // rel that stops the opened page reaching back into this one.
      if (href.startsWith("/") || href.startsWith("#")) {
        return <Link href={href}>{children}</Link>;
      }
      return (
        <a href={href} rel="noopener noreferrer" target="_blank">
          {children}
        </a>
      );
    },
  },

  types: {
    // A data table. Cells arrive as pipe-separated strings — the plainest
    // thing an editor can type — and are split here. Each one is numbered
    // (stamped by <Prose>), carries an id another page can link to, a
    // caption saying what it is, and a link to the same data as CSV (P03).
    guideTable: ({ value }) => {
      const t = tableOf(value as RawBlock);
      if (!t) return null;
      const { columns, rows } = t;
      const n = Number((value as { _n?: number })._n ?? 0);
      const caption = t.caption ?? (value as { _heading?: string })._heading;
      return (
        <div className="my-8">
        <div className="overflow-x-auto">
          <table id={n ? `table-${n}` : undefined} className="scroll-mt-28">
            {n || caption ? (
              <caption className="text-ink-3 caption-top pb-3 text-left text-sm">
                {n ? (
                  <a href={`#table-${n}`} className="text-ink font-semibold">
                    Table {n}.
                  </a>
                ) : null}
                {caption ? `${n ? " " : ""}${caption}` : null}
              </caption>
            ) : null}
            <thead>
              <tr>
                {columns.map((c) => (
                  <th key={c} scope="col">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i}>
                  {r.map((cell, j) =>
                    j === 0 ? (
                      <th key={j} scope="row">
                        {cell}
                      </th>
                    ) : (
                      <td key={j} className="whitespace-pre-line">
                        {cell}
                      </td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
          {slug && n ? (
            <p className="mt-2 text-xs">
              <a
                href={`/resources/${slug}/table-${n}.csv`}
                download={`margo-${slug}-table-${n}.csv`}
                className="text-accent-400 underline-offset-4 hover:underline"
              >
                Download table {n} as CSV
              </a>
            </p>
          ) : null}
        </div>
      );
    },
    // The answer up front, as a plain paragraph in the article's flow: an
    // <aside> is read as a sidebar and dropped by text extraction, so the
    // answer under the first question went missing (3rd Shade fix 10).
    // The panel look is on the paragraph itself.
    callout: ({ value }) => (
      <p className="rounded-card border-line border-l-accent-400 text-ink-3 my-8 border border-l-2 bg-[#0B0D10] p-6 text-sm leading-relaxed">
        {value?.title ? (
          <>
            <strong className="text-ink font-semibold">{String(value.title)}</strong>
            <br />
          </>
        ) : null}
        {String(value?.body ?? "")}
      </p>
    ),
    // An image inside the prose. Still a registry key, never an upload — the
    // same contract as the rest of the site.
    guideImage: ({ value }) => {
      const key = String(value?.key ?? "");
      if (!key) return null;
      return (
        <figure>
          <Img k={key} sizes="(max-width: 768px) 100vw, 68ch" />
          {value?.caption ? <figcaption>{String(value.caption)}</figcaption> : null}
        </figure>
      );
    },
  },
});

export type ProseValue = Parameters<typeof PortableText>[0]["value"];

/** True when there is at least one block with actual text in it. */
export function hasProse(value: unknown): boolean {
  if (!Array.isArray(value) || value.length === 0) return false;
  return value.some((block) => {
    const b = block as { _type?: string; children?: Array<{ text?: string }> };
    if (b._type !== "block") return true; // an image or other object counts
    return (b.children ?? []).some((c) => (c.text ?? "").trim().length > 0);
  });
}

/**
 * `slug` is the guide's, for the per-table CSV links; without it the tables
 * are still numbered but offer no download.
 */
export function Prose({ value, slug }: { value: ProseValue; slug?: string }) {
  // The renderer sees one block at a time, so each table is stamped with its
  // number first — the same count guideTables() and the CSV route use.
  const tables = guideTables(Array.isArray(value) ? value : [value]);
  let n = 0;
  const numbered = (Array.isArray(value) ? value : [value]).map((b) => {
    if (!tableOf(b as RawBlock)) return b;
    const t = tables[n++];
    return { ...(b as object), _n: t.n, _heading: t.caption };
  }) as ProseValue;
  return <PortableText value={numbered} components={componentsFor(slug)} />;
}
