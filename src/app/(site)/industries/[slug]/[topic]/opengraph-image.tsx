import { landingBySlug } from "@/content/industry-landings";
import { getIndustryPage } from "@/lib/industry-source";
import { cardTitle, ogCard, OG_SIZE, OG_TYPE } from "@/lib/og-card";

export const size = OG_SIZE;
export const contentType = OG_TYPE;
export const alt = "Margo Rubber Products industry landing page";

/**
 * Share card for the industry landing pages (src/content/industry-landings.ts).
 * Without it these pages had no og:image: buildMetadata sets openGraph per
 * page, which drops the card they would otherwise inherit (20 Dec 2026).
 */
export default async function Image({
  params,
}: {
  params: Promise<{ slug: string; topic: string }>;
}) {
  const { slug, topic } = await params;
  const landing = landingBySlug(slug, topic);
  const industry = (await getIndustryPage(slug))?.frontmatter?.navLabel;
  return ogCard({
    eyebrow: industry ? `Industry · ${industry}` : "Industry",
    title: landing ? cardTitle(landing.seo.title) : "Rubber components by industry",
  });
}
