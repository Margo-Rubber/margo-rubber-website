import { ogCard, OG_SIZE, OG_TYPE } from "@/lib/og-card";

export const size = OG_SIZE;
export const contentType = OG_TYPE;
export const alt = "Margo Rubber Products: press and media";

/** Share card for /press. Without its own file the page had no og:image (20 Dec 2026). */
export default function Image() {
  return ogCard({ eyebrow: "Press & media", title: "Writing about Margo Rubber Products" });
}
