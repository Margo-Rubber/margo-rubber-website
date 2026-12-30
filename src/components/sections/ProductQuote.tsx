import { getSitePage } from "@/lib/page-source";
import { getSiteSettings } from "@/lib/settings";
import { productsHubSchema } from "@/content/schemas";
import { Section } from "@/components/ui/Section";
import { QuoteBand } from "@/components/sections/QuoteBand";
import { CustomPartsNote } from "@/components/sections/CustomPartsNote";

/**
 * THE QUOTE FORM ON A PRODUCT OR INDUSTRY PAGE
 *
 * 3rd Shade change plan, ticket 1 (28 Dec 2026): none of the 53 pages under
 * /products/ had an enquiry form, so a buyer who landed on one from search
 * had to leave it to ask for a price. This is the "Request a Quotation" band
 * from /products, the same fields, labels and submit handler (source
 * "products", one GA4 lead event), with two differences:
 *
 * - the product drop-down is a text field pre-filled with this page's part,
 *   which the buyer can edit (`defaultPart`);
 * - the phone line's note shows the confirmed hours from site settings, not
 *   the "Mon–Sat, 9am–6pm" note the /products copy carries.
 *
 * The section's id is "quote": the page's own quote buttons point to #quote.
 */
export async function ProductQuote({
  part,
  formId,
  customLink = false,
}: {
  part: string;
  formId: string;
  /** Show the line that links to /custom-moulded-rubber-parts (fix 1). */
  customLink?: boolean;
}) {
  const [fm, settings] = await Promise.all([getSitePage("products", productsHubSchema), getSiteSettings()]);
  const q = fm.quote;
  if (!q) return null;

  const contacts = q.contacts.map((c) =>
    c.icon === "phone" ? { ...c, note: settings.entity.hours } : c,
  );

  return (
    <Section id="quote" className="bg-surface scroll-mt-24">
      <QuoteBand
        eyebrow={q.eyebrow}
        heading={q.heading}
        body={q.body}
        contactHeading={q.contactHeading}
        contacts={contacts}
        promiseHeading={q.promiseHeading}
        promises={q.promises}
        fields={q.fields}
        submitLabel={q.submitLabel}
        attachLabel={q.attachLabel}
        attachHint={q.attachHint}
        defaultPart={part}
        formId={formId}
        note={customLink ? <CustomPartsNote /> : undefined}
      />
    </Section>
  );
}
