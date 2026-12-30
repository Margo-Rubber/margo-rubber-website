import Link from "next/link";
import { trail } from "@/lib/breadcrumbs";
import { buildMetadata } from "@/lib/seo";
import { pageGraph } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { LegalHero } from "@/components/sections/LegalBlocks";
import { FAQAccordion } from "@/components/sections/HubBlocks";
import { Section } from "@/components/ui/Section";
import { FurtherReading } from "@/components/sections/FurtherReading";
import { FAQ_PATH, ORDERING_FAQS } from "@/content/ordering-faqs";

/**
 * /faq — the ordering and quality questions every part answers alike.
 *
 * They were repeated on up to 33 product pages until the 11 Dec 2026
 * re-audit; product and category pages now drop them (ordering-faqs.ts) and
 * link here. The FAQPage node is built from the same list the page renders.
 */

const PAGE = {
  status: "published" as const,
  seo: {
    title: "Ordering and Quality Questions | Margo Rubber",
    description:
      "Minimum order, drawing formats, reverse-engineering, test reports and export payment terms for Margo Rubber's moulded rubber parts, answered once for every part.",
  },
};

export function generateMetadata() {
  return buildMetadata(PAGE, FAQ_PATH);
}

export default async function FaqPage() {
  const crumbs = trail(["FAQ", FAQ_PATH]);
  const items = [...ORDERING_FAQS];

  return (
    <>
      <JsonLd
        status={PAGE.status}
        graph={await pageGraph({
          path: FAQ_PATH,
          name: PAGE.seo.title,
          description: PAGE.seo.description,
          crumbs,
          faqs: items,
        })}
      />

      <LegalHero
        badge="FAQ"
        h1="Ordering and quality questions"
        intro="The answers that hold for every Margo part: minimum order, drawings, test reports and export terms. Questions about a particular part are on that part's page."
        lastUpdated={null}
        breadcrumb={crumbs}
      />

      <Section eyebrow="ORDERING AND QUALITY" eyebrowVariant="rule" heading="Common questions from buyers">
        <div className="mx-auto max-w-[860px]">
          <FAQAccordion items={items} />
          <p className="text-ink-4 mt-8 text-sm leading-relaxed">
            Not answered here?{" "}
            <Link href="/contact" className="text-accent-400 underline underline-offset-4">
              Send us your question or drawing
            </Link>
            .
          </p>
        </div>
      </Section>

      <FurtherReading slugs={["how-to-evaluate-a-rubber-manufacturer", "india-vs-china-rubber-sourcing"]} />
    </>
  );
}
