import Link from "next/link";
import { CUSTOM_PARTS_PATH } from "@/content/custom-parts";

/**
 * One line under the quote heading that points to the custom moulded parts
 * page (handover fix 1: linked from /products and the o-rings, gaskets,
 * grommets, bellows, diaphragms, bushes and pads pages).
 */
export function CustomPartsNote() {
  return (
    <p className="text-ink-4 mx-auto mt-3 max-w-[62ch] text-sm leading-relaxed">
      Part not listed, or a shape of your own? See{" "}
      <Link href={CUSTOM_PARTS_PATH} className="text-accent-400 hover:underline">
        custom moulded rubber parts
      </Link>
      .
    </p>
  );
}

/** The category pages that carry the line, by slug. */
export const CUSTOM_PARTS_LINKED = new Set([
  "o-rings",
  "gaskets",
  "grommets",
  "bellows",
  "diaphragms",
  "bushes",
  "pads-stoppers-caps",
]);
