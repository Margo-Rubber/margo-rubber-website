/**
 * AS568 O-RING SIZES — the 349 dash numbers from −001 to −475.
 *
 * Nominal inside diameter and cross-section in inches, as the standard gives
 * them; millimetres are those figures × 25.4. The larger sizes are written as
 * runs, because there the diameter goes up by one fixed step per dash number.
 *
 * Checked 21 Dec 2026: all 349 sizes, inch and millimetre, against one
 * published table of the standard, and 47 of them (the ends of each series
 * and the changes of step) against a second, eFunda's AS 568A pages. Repeat
 * both checks before changing a figure. The 900 series (straight-thread tube
 * fitting boss seals) is numbered separately and is not listed.
 */

/** From this dash number, to this one: first inside diameter, then the step. */
type Run = [from: number, to: number, firstId: number, step: number];

type Series = {
  /** "0" for −0xx, "1" for −1xx … */
  series: string;
  /** Cross-section, inches. */
  cs: number;
  ids: Map<number, number>;
};

const round3 = (n: number) => Math.round(n * 1000) / 1000;

function expand(listed: Record<number, number>, runs: Run[]): Map<number, number> {
  const ids = new Map<number, number>(Object.entries(listed).map(([d, id]) => [Number(d), id]));
  for (const [from, to, firstId, step] of runs) {
    for (let d = from; d <= to; d++) ids.set(d, round3(firstId + (d - from) * step));
  }
  return new Map([...ids].sort((a, b) => a[0] - b[0]));
}

/**
 * Up to about 2 in the table steps by 1/32 or 1/16 in and rounds to three
 * places, so the small sizes are listed as printed rather than calculated.
 */
const listFrom = (first: number, ids: number[]) =>
  Object.fromEntries(ids.map((id, i) => [first + i, id])) as Record<number, number>;

const AS568: Series[] = [
  {
    series: "0",
    cs: 0.07,
    ids: expand(
      listFrom(1, [
        0.029, 0.042, 0.056, 0.07, 0.101, 0.114, 0.145, 0.176, 0.208, 0.239, 0.301, 0.364, 0.426, 0.489, 0.551,
        0.614, 0.676, 0.739, 0.801, 0.864, 0.926, 0.989, 1.051, 1.114, 1.176, 1.239, 1.301, 1.364,
      ]),
      [[29, 41, 1.489, 0.125], [42, 50, 3.239, 0.25]],
    ),
  },
  {
    series: "1",
    cs: 0.103,
    ids: expand(
      listFrom(102, [
        0.049, 0.081, 0.112, 0.143, 0.174, 0.206, 0.237, 0.299, 0.362, 0.424, 0.487, 0.549, 0.612, 0.674, 0.737,
        0.799, 0.862, 0.924, 0.987, 1.049, 1.112, 1.174, 1.237, 1.299, 1.362, 1.424, 1.487, 1.549, 1.612, 1.674,
        1.737, 1.799, 1.862, 1.925, 1.987, 2.05, 2.112, 2.175, 2.237, 2.3, 2.362, 2.425, 2.487, 2.55, 2.612,
        2.675, 2.737, 2.8, 2.862, 2.987,
      ]),
      [[152, 178, 3.237, 0.25]],
    ),
  },
  {
    series: "2",
    cs: 0.139,
    ids: expand(
      listFrom(201, [
        0.171, 0.234, 0.296, 0.359, 0.421, 0.484, 0.546, 0.609, 0.671, 0.734, 0.796, 0.859, 0.921, 0.984, 1.046,
        1.109, 1.171, 1.234, 1.296, 1.359, 1.421, 1.484,
      ]),
      [[223, 258, 1.609, 0.125], [259, 274, 6.234, 0.25], [275, 278, 10.484, 0.5], [279, 281, 12.984, 1], [282, 284, 15.955, 1]],
    ),
  },
  {
    series: "3",
    cs: 0.21,
    ids: expand(
      listFrom(309, [
        0.412, 0.475, 0.537, 0.6, 0.662, 0.725, 0.787, 0.85, 0.912, 0.975, 1.037, 1.1, 1.162, 1.225, 1.287, 1.35,
      ]),
      [[325, 361, 1.475, 0.125], [362, 377, 6.225, 0.25], [378, 381, 10.475, 0.5], [382, 384, 12.975, 1], [385, 391, 15.955, 1], [392, 395, 22.94, 1]],
    ),
  },
  {
    series: "4",
    cs: 0.275,
    ids: expand({}, [[425, 437, 4.475, 0.125], [438, 445, 6.225, 0.25], [446, 460, 8.475, 0.5], [461, 469, 15.955, 0.5], [470, 471, 20.955, 1], [472, 475, 22.94, 1]]),
  },
];

/** −001 to −003 are thinner than the rest of their series. */
const THIN: Record<number, number> = { 1: 0.04, 2: 0.05, 3: 0.06 };

/** Worked in whole thousandths of an inch, so an exact half rounds up. */
const mm = (inches: number) => (Math.round((Math.round(inches * 1000) * 254) / 100) / 100).toFixed(2);

export const AS568_COLUMNS = ["AS568 size", "ID (mm)", "Cross-section (mm)", "OD (mm)", "ID (in)", "Cross-section (in)"];

/** One row per size, in dash-number order — the page's table and the CSV. */
export const AS568_ROWS: string[][] = AS568.flatMap(({ ids, cs }) =>
  [...ids].map(([dash, id]) => {
    const w = THIN[dash] ?? cs;
    return [`-${String(dash).padStart(3, "0")}`, mm(id), mm(w), mm(id + 2 * w), id.toFixed(3), w.toFixed(3)];
  }),
);

/** SpecTable filter chips: a label, then the dash numbers it selects. */
export const AS568_CHIPS = [
  "All sizes",
  ...AS568.map(({ series, cs }) => `${mm(cs)} mm (-${series}xx) :: ^-${series}\\d\\d$`),
];

/** The guide that carries the chart, and the chart's CSV beside it. */
export const AS568_GUIDE = "o-ring-size-chart";
export const AS568_CSV = "as568-o-ring-sizes.csv";
