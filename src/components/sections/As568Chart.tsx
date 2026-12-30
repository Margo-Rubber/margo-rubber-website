import { Container } from "@/components/ui/Section";
import { SpecTable } from "@/components/sections/SpecTable";
import { AS568_CHIPS, AS568_COLUMNS, AS568_CSV, AS568_ROWS } from "@/content/as568";

/**
 * The full AS568 chart on /resources/o-ring-size-chart (21 Dec 2026).
 *
 * The guide explained the numbering but listed no sizes, while the pages that
 * rank for "o-ring size chart" all carry the table. Every row is in the HTML;
 * the filter only hides rows. It sits above the guide text because a size
 * lookup is what most readers of this page came for.
 */
export function As568Chart({ slug }: { slug: string }) {
  const count = AS568_ROWS.length;
  return (
    <section aria-labelledby="as568-sizes-heading" className="border-line border-t pt-12 pb-14">
      <Container>
        <h2 id="as568-sizes-heading" className="text-h2">
          AS568 O-ring size chart: all {count} sizes
        </h2>
        <p className="text-ink-3 mt-4 max-w-[68ch] leading-relaxed">
          Look up a ring by its dash number, or type the inside diameter you measured. Every size from
          -001 to -475 is listed in millimetres and inches.
        </p>
        <div className="mt-8 max-w-[60rem]">
          <SpecTable
            id="as568-sizes"
            caption={`AS568 O-ring sizes -001 to -475: inside diameter, cross-section and outside diameter`}
            columns={AS568_COLUMNS}
            rows={AS568_ROWS}
            chips={AS568_CHIPS}
            searchPlaceholder="Try -214 or 24.99"
            searchLabel="Search by dash number or dimension"
            scrollLabel="AS568 O-ring sizes"
            footnote={
              "Nominal sizes to SAE AS568, for reference; not a stock list. Millimetres are converted from the inch sizes. Outside diameter is the inside diameter plus two cross-sections.\nCross-section tolerance: ±0.08 mm on 1.78 and 2.62 mm, ±0.10 mm on 3.53 mm, ±0.13 mm on 5.33 mm, ±0.15 mm on 6.99 mm.\nThe 900-series sizes for tube-fitting boss seals are numbered separately and are not listed here."
            }
          />
          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
            <a
              href={`/resources/${slug}/${AS568_CSV}`}
              download={`margo-${AS568_CSV}`}
              className="text-accent-400 underline-offset-4 hover:underline"
            >
              Download all {count} sizes as CSV
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
