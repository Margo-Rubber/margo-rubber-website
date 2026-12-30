import Link from "next/link";
import Image from "next/image";
import { getSiteSettings } from "@/lib/settings";
import { buildMetadata, SITE_URL } from "@/lib/seo";
import { pageGraph } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { trail } from "@/lib/breadcrumbs";
import { Container } from "@/components/ui/Section";
import { INSIGHTS, LOGO_FILES, MD_STATEMENT } from "@/content/press";

/**
 * /press — the media page (3rd Shade ticket P01, 18 Nov 2026).
 *
 * What a journalist needs to write about Margo without a phone call: a fact
 * sheet, a boilerplate paragraph, the logo files, the MD's statement and who
 * to ask. Every fact is read from Site settings, so a correction made in the
 * Studio reaches this page with the rest of the site. The MD's statement
 * comes from src/content/press.ts and is absent until it has been approved.
 *
 * /news and /media 301 here (src/content/redirects.ts).
 */

const SEO = {
  status: "published" as const,
  seo: {
    title: "Press & Media | Margo Rubber Products",
    description:
      "Fact sheet, company boilerplate, logo files and press contact for Margo Rubber Products, rubber moulder in Nashik, India.",
  },
};

export async function generateMetadata() {
  return buildMetadata(SEO, "/press");
}

/** 5000000 → "5 million": international press reads millions, not lakh. */
const lakh = (n: number) => (n >= 1e6 ? `${+(n / 1e6).toFixed(1)} million` : n.toLocaleString("en-IN"));

export default async function PressPage() {
  const { entity, commercial, certifications } = await getSiteSettings();
  const crumbs = trail(["Press", "/press"]);
  const city = `${entity.address.locality}, ${entity.address.region}`;

  // The boilerplate is built from the same settings the fact sheet shows.
  // Mid-sentence, so a capitalised first word ("Manufacturer of …") is
  // lowered (change plan ticket 13); an acronym such as "ISO" is left alone.
  const raw = entity.description.trim().replace(/\.$/, "");
  const description = /^[A-Z][a-z]/.test(raw) ? raw[0].toLowerCase() + raw.slice(1) : raw;
  const article = /^[aeiou]/i.test(description) ? "an" : "a";
  const boilerplate = `${entity.legalName} is ${article} ${description}. Founded in ${entity.foundingYear} and based in ${city}, the firm moulds and extrudes rubber parts to customer drawings for OEMs and their suppliers in India and abroad.`;

  const facts: [string, React.ReactNode][] = [
    ["Name", entity.legalName],
    ["Founded", String(entity.foundingYear)],
    ["Based in", city + ", India"],
    ["Address", entity.address.street + `, ${entity.address.locality} ${entity.address.postalCode}`],
    ["What we make", "Moulded and extruded rubber components: O-rings, oil seals, gaskets, bushes, mounts and custom profiles"],
    ["Installed capacity", `${lakh(commercial.capacityInstalledMonthly)} pieces a month`],
    ["Certification", certifications.line],
    ...(entity.gstin ? ([["GSTIN", entity.gstin]] as [string, string][]) : []),
    ["Website", <a key="w" href={SITE_URL} className="text-accent-400 underline-offset-4 hover:underline">www.margorubber.com</a>],
  ];

  const coverage = INSIGHTS.filter((i) => i.kind === "press").length;

  return (
    <article className="bg-canvas">
      <JsonLd
        status={SEO.status}
        graph={await pageGraph({
          path: "/press",
          name: SEO.seo.title,
          description: SEO.seo.description,
          crumbs,
        })}
      />

      <header className="hero-offset pb-12">
        <Container>
          <Breadcrumb items={crumbs} />
          <p className="text-eyebrow text-accent-400 mt-8 font-mono uppercase">Press &amp; media</p>
          <h1 className="text-display-2 mt-4 max-w-[24ch]">Writing about Margo Rubber Products</h1>
          <p className="text-ink-3 mt-6 max-w-[60ch] leading-relaxed">
            The facts, the paragraph to describe us, our logo files and who to ask. Everything here may be
            quoted or reproduced in coverage of Margo.
          </p>
        </Container>
      </header>

      <Container className="grid gap-14 pb-20">
        <section aria-labelledby="facts" className="max-w-[68ch]">
          <h2 id="facts" className="text-h2">Fact sheet</h2>
          <div className="border-line rounded-card mt-6 overflow-x-auto border">
            <table id="fact-sheet" className="w-full border-collapse text-sm">
              <caption className="sr-only">Margo Rubber Products fact sheet</caption>
              <tbody>
                {facts.map(([k, v]) => (
                  <tr key={k} className="odd:bg-surface-2/40">
                    <th scope="row" className="border-line text-ink border-t px-4 py-3 text-left align-top font-medium first:border-t-0 whitespace-nowrap">
                      {k}
                    </th>
                    <td className="border-line text-ink-2 border-t px-4 py-3 align-top">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section aria-labelledby="boilerplate" className="max-w-[68ch]">
          <h2 id="boilerplate" className="text-h2">About Margo, in one paragraph</h2>
          <p className="text-ink-4 mt-3 text-sm">For the end of a story or a press release.</p>
          <blockquote className="rounded-card border-line border-l-accent-400 text-ink-2 mt-6 border border-l-2 bg-[#0B0D10] p-6 leading-relaxed">
            {boilerplate}
          </blockquote>
        </section>

        {MD_STATEMENT && (
          <section aria-labelledby="statement" className="max-w-[68ch]">
            <h2 id="statement" className="text-h2">Statement from the managing director</h2>
            <figure className="mt-6 grid gap-6 md:grid-cols-[180px_1fr]">
              {MD_STATEMENT.photo && (
                <Image
                  src={MD_STATEMENT.photo.src}
                  alt={MD_STATEMENT.photo.alt}
                  width={MD_STATEMENT.photo.width}
                  height={MD_STATEMENT.photo.height}
                  className="rounded-card h-auto w-full object-cover"
                />
              )}
              <div>
                <blockquote className="text-ink-2 space-y-4 leading-relaxed">
                  {MD_STATEMENT.text.split(/\n\s*\n/).map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </blockquote>
                <figcaption className="text-ink-4 mt-4 text-sm">
                  {MD_STATEMENT.name}, {MD_STATEMENT.role}
                </figcaption>
              </div>
            </figure>
          </section>
        )}

        <section aria-labelledby="logos" className="max-w-[68ch]">
          <h2 id="logos" className="text-h2">Logo files</h2>
          <p className="text-ink-4 mt-3 text-sm">Please use the logo as supplied: no recolouring, stretching or effects.</p>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {LOGO_FILES.map((f) => (
              <li key={f.label} className="rounded-card border-line flex items-center gap-4 border bg-[#0B0D10] p-4">
                <span className="flex size-16 shrink-0 items-center justify-center rounded bg-white p-2">
                  <Image src={f.href} alt="" width={56} height={56} className="h-auto max-h-12 w-auto" />
                </span>
                <span className="grid gap-1 text-sm">
                  <span className="text-ink font-medium">{f.label}</span>
                  <span className="text-ink-4">
                    {f.format} · {f.size}
                  </span>
                  <a href={f.href} download className="text-accent-400 underline-offset-4 hover:underline">
                    Download {f.format}
                  </a>
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="contact" className="max-w-[68ch]">
          <h2 id="contact" className="text-h2">Press contact</h2>
          <address className="text-ink-2 mt-6 grid gap-1 not-italic leading-relaxed">
            <span>
              Email:{" "}
              <a href={`mailto:${entity.email}`} className="text-accent-400 underline-offset-4 hover:underline">
                {entity.email}
              </a>
            </span>
            <span>Phone: {entity.phone}</span>
            <span className="text-ink-4 text-sm">{entity.hours}</span>
          </address>
          <p className="text-ink-3 mt-6 text-sm leading-relaxed">
            {coverage > 0 ? (
              <>
                Coverage of Margo and articles we have written are listed on{" "}
                <Link href="/insights" className="text-accent-400 underline-offset-4 hover:underline">Insights</Link>.
              </>
            ) : (
              <>
                For background on how we work, see{" "}
                <Link href="/about" className="text-accent-400 underline-offset-4 hover:underline">About Margo</Link> and{" "}
                <Link href="/manufacturing" className="text-accent-400 underline-offset-4 hover:underline">Manufacturing</Link>.
              </>
            )}
          </p>
        </section>
      </Container>
    </article>
  );
}
