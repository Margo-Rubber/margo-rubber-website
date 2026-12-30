"use client";

import NextImage from "next/image";
import { getImage } from "@/content/images";
import { useImageOverride } from "@/components/ui/ImageOverrideProvider";

/**
 * The ONLY way an image reaches the page.
 *
 * Takes a registry key, never a path. Width/height/alt come from the registry,
 * so CLS is structurally impossible and alt text can't be forgotten.
 *
 * TWO SOURCES, one contract.
 *
 * Most images on the site are still stock stand-ins held in the registry. When
 * a real photograph arrives, somebody at Margo uploads it against this slot in
 * the CMS, and it wins here — same key, same position, different file.
 *
 * The override supplies its own width, height, alt text and blurred
 * placeholder, so every guarantee the registry provides survives the swap.
 * Anything incomplete never reaches this component: `getImageOverrides` drops
 * it and the stock image renders instead, on the principle that a worse-looking
 * correct page beats a better-looking broken one.
 *
 * A client component because four of the components that draw images are
 * themselves client components, and the override map has to be readable
 * synchronously from all of them.
 */
export function Img({
  k,
  className,
  priority = false,
  urgent = false,
  sizes,
  fill = false,
  alt,
  fallbackAlt,
}: {
  k: string;
  className?: string;
  priority?: boolean;
  /**
   * Fetch first, but only where the image is shown: stays lazy (no preload),
   * with fetchpriority="high". For a hero photo that only one screen size
   * draws, as Next 16's image docs advise, so phones skip the desktop one.
   */
  urgent?: boolean;
  sizes?: string;
  fill?: boolean;
  /**
   * Overrides the registry/CMS alt for this one placement — for an image
   * whose meaning depends on where it sits (the logo inside the home link).
   */
  alt?: string;
  /**
   * Used only when the registry/CMS alt is empty: a product photo whose
   * upload has no alt text still gets a name (re-audit 11 Dec: 134 empty
   * alts, the industry product cards among them).
   */
  fallbackAlt?: string;
}) {
  const stock = getImage(k);
  const uploaded = useImageOverride(k);

  const base = uploaded
    ? { src: uploaded.url, alt: uploaded.alt, w: uploaded.w, h: uploaded.h, blur: uploaded.blur }
    : stock;
  const img =
    alt !== undefined ? { ...base, alt } : !base.alt && fallbackAlt ? { ...base, alt: fallbackAlt } : base;

  /**
   * No blur-up placeholders (placeholder="empty", Next's default) — D2,
   * 21 Oct 2026. Each one inlined ~1 KB of base64 into the HTML, and the
   * page also carried it a second time in the React payload: /products/o-rings
   * grew from 269 KB to 579 KB, 241 KB of it 208 blur previews. Width and
   * height still reserve the space, so nothing shifts as photos arrive.
   */

  if (fill) {
    return (
      <NextImage
        src={img.src}
        alt={img.alt}
        fill
        priority={priority}
        // The LCP element asks for the network first (sheet 01 §01:
        // fetchpriority="high" on the hero background only).
        fetchPriority={priority || urgent ? "high" : undefined}
        sizes={sizes ?? "100vw"}
        className={className}
      />
    );
  }

  return (
    <NextImage
      src={img.src}
      alt={img.alt}
      width={img.w}
      height={img.h}
      priority={priority}
      fetchPriority={priority || urgent ? "high" : undefined}
      sizes={sizes}
      className={className}
    />
  );
}
