import { exportMapLandSvg } from "@/lib/export-map";

/**
 * The home export map's country outlines as one static SVG file. Built once
 * at build time from the same projection as the map (lib/export-map); it
 * reads no request data, so Cache Components prerenders it.
 */

export function GET() {
  return new Response(exportMapLandSvg(), {
    headers: {
      "Content-Type": "image/svg+xml; charset=utf-8",
      "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
    },
  });
}
