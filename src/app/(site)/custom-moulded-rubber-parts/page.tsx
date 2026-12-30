import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { EnquiryForm, EnquiryStatus, EnquirySubmit } from "@/components/forms/EnquiryForm";
import { AttachmentField } from "@/components/forms/AttachmentField";

/**
 * /custom-moulded-rubber-parts — 3rd Shade's developer handover, fix 1
 * (29 Dec 2026). The page arrived finished: text, form, metadata and
 * structured data are theirs, unchanged, apart from the imports, the outer
 * element (the (site) layout already renders <main>) and the FAQ questions,
 * which are <h3> like /faq (ticket 9).
 */

const URL = "https://www.margorubber.com/custom-moulded-rubber-parts";
const IMG = "/images/custom-moulded-rubber-parts";
const TITLE = "Custom Moulded Rubber Parts Manufacturer, Nashik | Margo";
const DESCRIPTION =
  "Rubber parts moulded to your drawing in EPDM, NBR, FKM, silicone and four more compounds. Compression, transfer and injection moulding in Nashik, India.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: URL, languages: { en: URL, "x-default": URL } },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    siteName: "Margo Rubber Products",
    type: "website",
    images: [`${IMG}/hero.jpg`],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

const FACTS = [
  ["Moulding processes", "Compression, transfer, injection"],
  ["Rubber compounds", "Eight, mixed in-house"],
  ["Hardness range", "30 to 90 Shore A"],
  ["Quotation", "Within 48 hours"],
];

const PARTS = [
  ["O-rings", "o-rings", "Metric and inch sizes to AS568, ISO 3601, JIS B2401 and DIN 3771, or to your own bore and section.", "/products/o-rings"],
  ["Gaskets", "gaskets", "Flat, profiled and shaped gaskets, moulded to the groove or flange on your drawing.", "/products/gaskets"],
  ["Grommets", "grommets", "Cable and pipe grommets that seal the panel hole and keep the edge off the cable.", "/products/grommets"],
  ["Bellows and boots", "bellows", "Convoluted covers that keep dust and water off rods, joints and shafts.", "/products/bellows"],
  ["Diaphragms", "diaphragms", "Thin, flexing parts for pumps, valves and regulators, held to an even wall.", "/products/diaphragms"],
  ["Bushes", "bushes", "Plain rubber bushes for pivots and mountings, with hardness set to the load.", "/products/bushes"],
  ["Pads, stoppers and caps", "pads", "Feet, bump pads, plugs and end caps, including small parts in high counts.", "/products/pads-stoppers-caps"],
  ["Parts to your own shape", "custom", "Any solid rubber shape that can be moulded, from a drawing, a CAD file or a worn part.", "#quote"],
];

const MATERIALS = [
  ["epdm", "EPDM", "EPDM", "−40 to +140 °C", "40–90 Shore A", "Water, steam, brake fluid, sun and ozone. Not for petroleum oils."],
  ["nbr", "NBR", "Nitrile (NBR)", "−30 to +120 °C", "40–90 Shore A", "Petroleum oils, hydraulic fluids and greases. The usual first choice for oil contact."],
  ["fkm", "FKM", "Fluoroelastomer (FKM)", "−20 to +250 °C", "60–90 Shore A", "Hot oils, fuels and aggressive chemicals. Rated to 200 °C in continuous service."],
  ["silicone", "VMQ", "Silicone (VMQ)", "−60 to +220 °C", "30–80 Shore A", "The widest temperature range of the eight. Poor against abrasion."],
  ["aem", "AEM", "Ethylene acrylic (AEM)", "−40 to +175 °C", "50–80 Shore A", "Oil, heat and ozone together, with low compression set. 160 °C in continuous service."],
  ["neoprene", "CR", "Neoprene (CR)", "−40 to +120 °C", "40–90 Shore A", "Weather, refrigerants and moderate oil. Flame-retardant."],
  ["natural-rubber", "NR", "Natural rubber (NR)", "−20 to +90 °C", "30–80 Shore A", "The highest resilience here, for damping and shock. Keep it away from oil, fuel and lasting heat."],
  ["sbr", "SBR", "Styrene-butadiene (SBR)", "−30 to +100 °C", "40–90 Shore A", "Abrasion resistance at a low price, in water and mild service. Not for oil or fuel."],
];

const STEPS = [
  ["Drawing review", "An engineer checks the shape, tolerance, working temperature and what the part touches. If something will be hard to mould, you hear it before you pay for a mould."],
  ["Quotation", "You get a price, a compound recommendation and a feasibility report. The mould is priced separately, so you can see what is one-time and what is per part."],
  ["Mould making", "The mould is made in our own toolroom from your CAD file, section drawing or a worn part."],
  ["First parts", "The first two pieces off the mould are measured against the drawing. Production starts after the dimensions are approved."],
  ["Production", "Dimensions are checked every half hour and press temperature and time every hour. Flash is removed by cryogenic deflashing or trimming."],
  ["Packing", "Parts are counted into HDPE bags and packed in labelled cartons, ready for your stores or your forwarder."],
];

const TESTS = [
  ["In-house", [
    ["Shore A hardness", "ASTM D2240 / ISO 48-4"],
    ["Tensile strength and elongation", "ASTM D412 / ISO 37"],
    ["Compression set", "ASTM D395 / ISO 815-1"],
    ["Heat ageing", "ASTM D573 / ISO 188"],
    ["Specific gravity", "ASTM D297 / ISO 2781"],
    ["Cure curve, every batch", "ISO 6502-2"],
  ]],
  ["Dimensions and outside tests", [
    ["Moulded tolerance classes", "ISO 3302-1, M1–M4"],
    ["Measuring instruments", "Read to ±0.01 mm"],
    ["Sampling plan", "Based on IS 2500"],
    ["Ozone", "Partner lab, on request"],
    ["Abrasion", "Partner lab, on request"],
    ["Tear strength", "Partner lab, on request"],
  ]],
] as const;

const TIMES = [
  ["Quotation", "With feasibility report", "48 hrs"],
  ["Prototype", "From approved drawing", "48–72 hrs"],
  ["Production", "Ex-works Nashik, with the mould ready", "3–4 weeks"],
  ["New mould", "Depends on part size and cavities", "Quoted per part"],
];

const FAQ = [
  ["What is the minimum order?", "10,000 pieces per part number, per compound, or quoted against the part where size or complexity sets the price. Prototype and first-article lots sit outside the minimum and are quoted separately."],
  ["What do you need to give a price?", "A drawing with dimensions, the quantity, and what the part touches: oil, water, heat, weather or chemicals. If you already specify a compound and hardness, add those. If you don't, we will recommend them."],
  ["I have a worn part but no drawing. Can you still make it?", "Yes. The mould can be made from a sample. Send photos with the main dimensions first, and we will tell you where to send the part."],
  ["Who pays for the mould?", "The mould is quoted up front, as its own line. It can be paid once, spread over the part price, or credited against volume."],
  ["Which rubber should I choose?", "Start with the fluid and the temperature. Petroleum oil points to NBR, or to FKM when it is hot. Water, steam and outdoor use point to EPDM. Very high or very low temperature points to silicone. Tell us both and we will confirm the grade."],
  ["What tolerance can you hold?", "Moulded rubber is toleranced to ISO 3302-1, in classes M1 to M4. A tighter class costs more in mould and inspection, so mark only the dimensions that need it."],
  ["Is my drawing kept confidential?", "Yes. Drawings and files you send us are treated as confidential."],
  ["Do you quote buyers outside India?", "Yes. Give the country, the port and the Incoterm you want, and the quotation will be written on that basis. We use “moulded” here; it is the same process as “molded” on a US drawing."],
];

const GUIDES = [
  ["Gasket material selection guide", "/resources/gasket-material-selection-guide"],
  ["FKM or NBR for oil seals", "/resources/fkm-vs-nbr-oil-seal-guide"],
  ["Silicone or EPDM for high temperature", "/resources/silicone-vs-epdm-high-temperature-seals"],
  ["O-ring size chart", "/resources/o-ring-size-chart"],
];

const SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${URL}#service`,
      name: "Custom moulded rubber parts",
      serviceType: "Compression, transfer and injection moulding of rubber",
      description: DESCRIPTION,
      url: URL,
      provider: { "@id": "https://www.margorubber.com/#organization" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.margorubber.com/" },
        { "@type": "ListItem", position: 2, name: "Products", item: "https://www.margorubber.com/products" },
        { "@type": "ListItem", position: 3, name: "Custom Moulded Rubber Parts", item: URL },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ.map(([q, a]) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ],
};

const WRAP = "mx-auto w-full max-w-site px-6 md:px-[50px]";
const BTN =
  "inline-flex items-center gap-2 rounded-cta px-6 py-3 text-sm font-semibold transition-[color,background-color,border-color,opacity,transform] duration-200 ease-standard active:scale-[0.97]";
const LABEL = "text-eyebrow text-ink-4 font-mono uppercase";
const INPUT =
  "border-line text-ink placeholder:text-ink-4 focus:border-accent-400 mt-2 w-full rounded-lg border bg-[#0F1116] px-4 py-3 text-sm";

function Head({ eyebrow, title, children }: { eyebrow: string; title: string; children: React.ReactNode }) {
  return (
    <header className="mb-10 max-w-[62ch]">
      <p className="text-eyebrow text-accent-400 flex items-center gap-3 font-mono uppercase">{eyebrow}</p>
      <h2 className="text-h2 mt-3">{title}</h2>
      <p className="text-ink-3 mt-4 leading-relaxed">{children}</p>
    </header>
  );
}

function Field({ label, className, ...input }: { label: string } & React.ComponentProps<"input">) {
  return (
    <label className={className}>
      <span className={LABEL}>{label}</span>
      <input type="text" className={INPUT} {...input} />
    </label>
  );
}

function Choice({ label, name, first, options }: { label: string; name: string; first: string; options: string[] }) {
  return (
    <label>
      <span className={LABEL}>{label}</span>
      <select name={name} defaultValue="" className={INPUT}>
        <option value="">{first}</option>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </label>
  );
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }} />

      <header className="bg-canvas relative isolate overflow-hidden lg:flex lg:min-h-[calc(var(--header-h)+34vw)] lg:flex-col">
        <div className="absolute top-[var(--header-h)] right-0 bottom-0 left-[16%] -z-30 hidden [mask-image:linear-gradient(to_right,transparent,#000_22%)] lg:block">
          <Image src={`${IMG}/hero.jpg`} alt="" fill priority sizes="84vw" className="object-cover object-[right_center]" />
        </div>
        <div className="absolute inset-0 -z-10 hidden bg-[linear-gradient(to_right,rgb(0_0_0/0.92)_0%,rgb(0_0_0/0.8)_22%,rgb(0_0_0/0.45)_40%,transparent_58%)] lg:block" />
        <div className="from-canvas absolute inset-x-0 bottom-0 -z-10 hidden h-[12%] bg-gradient-to-t to-transparent lg:block" />
        <div className={`${WRAP} hero-offset pb-16 md:pb-20 lg:flex lg:flex-1 lg:flex-col`}>
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="text-ink-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm">
              <li><Link href="/">Home</Link></li>
              <li aria-hidden="true">›</li>
              <li><Link href="/products">Products</Link></li>
              <li aria-hidden="true">›</li>
              <li aria-current="page" className="text-ink-2">Custom Moulded Rubber Parts</li>
            </ol>
          </nav>
          <p className="text-eyebrow border-line-2 text-ink-2 inline-flex self-start rounded-pill border px-4 py-1.5 font-mono uppercase">
            ISO 9001:2015 (Moulded Parts) · Nashik, India
          </p>
          <h1 className="text-display-2 mt-6">
            Custom Moulded Rubber Parts,
            <br />
            <span className="text-accent-400">Made to Your Drawing</span>
          </h1>
          <p className="text-ink-3 mt-6 max-w-[52ch] leading-relaxed">
            Send a drawing, a CAD file or a worn part. We mix the compound, make the mould and press the parts at our own plant in Vilholi, Nashik, and quote within 48 hours.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#quote" className={`${BTN} bg-accent-400 text-canvas hover:opacity-90`}>Request a quotation</a>
            <a
              href="mailto:info@margorubber.in?subject=Quotation%20request%3A%20moulded%20rubber%20part"
              className={`${BTN} border border-line-2 text-ink hover:border-accent-400 hover:text-accent-400`}
            >
              Email info@margorubber.in
            </a>
          </div>
          <Image
            src={`${IMG}/hero.jpg`}
            alt="Two moulded black rubber diaphragms"
            width={1671}
            height={941}
            className="hero-media max-lg:max-w-[32rem] max-lg:brightness-[0.7] lg:hidden"
          />
        </div>
      </header>

      <div className="bg-canvas">
        <div className={`${WRAP} pb-12`}>
          <dl className="border-line mt-14 grid gap-8 border-t pt-6 sm:grid-cols-2 lg:grid-cols-4">
            {FACTS.map(([label, value]) => (
              <div key={label} className="flex flex-col">
                <dt className="text-ink-4 order-2 mt-1 text-xs">{label}</dt>
                <dd className="text-ink order-1 text-sm font-bold">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <section id="parts" className="bg-band py-[70px]">
        <div className={WRAP}>
          <Head eyebrow="01 · Parts we mould" title="Solid rubber parts, standard or your own shape">
            Every part here is plain moulded rubber. Pick the closest type, or send the shape you have.
          </Head>
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PARTS.map(([name, img, text, href], i) => (
              <li key={name} className="rounded-card border-line overflow-hidden border bg-[#080808]">
                <Link href={href} className="block h-full">
                  <div className="relative aspect-[4/3] bg-white">
                    <Image src={`${IMG}/${img}.jpg`} alt={`${name} in moulded rubber`} fill sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" className="object-cover" />
                  </div>
                  <div className="p-6">
                    <p className="text-eyebrow text-ink-4 font-mono">{String(i + 1).padStart(2, "0")}</p>
                    <h3 className="text-ink mt-3 text-base leading-snug font-semibold">{name}</h3>
                    <p className="text-ink-4 mt-2 text-sm">{text}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="materials" className="bg-surface py-[70px]">
        <div className={WRAP}>
          <Head eyebrow="02 · Materials" title="Eight compounds, chosen by fluid and temperature">
            The wrong compound swells, cracks or goes hard long before the part wears out. Tell us what it touches and how hot it runs, and the quotation will name the grade.
          </Head>
          <div className="bg-hairline grid gap-px sm:grid-cols-2 lg:grid-cols-4">
            {MATERIALS.map(([id, code, name, temp, hardness, text]) => (
              <div key={id} id={id} className="bg-card relative flex scroll-mt-24 flex-col">
                <div className="relative aspect-[5/2] overflow-hidden">
                  <Image src={`${IMG}/material-${id}.jpg`} alt="" fill sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" className="object-cover" />
                  <div className="bg-canvas/75 absolute top-3 left-3 rounded-full px-2.5 py-1 backdrop-blur">
                    <span className="text-eyebrow text-accent-400 font-mono uppercase">{code}</span>
                  </div>
                </div>
                <div className="flex flex-1 flex-col px-4 pt-3.5 pb-4">
                  <h3 className="text-ink text-base leading-snug font-semibold">{name}</h3>
                  <dl className="mt-3 flex gap-5">
                    <div>
                      <dt className="text-eyebrow text-ink-4 font-mono uppercase">Temp. range</dt>
                      <dd className="text-ink mt-1 text-sm font-medium">{temp}</dd>
                    </div>
                    <div className="border-line border-l pl-5">
                      <dt className="text-eyebrow text-ink-4 font-mono uppercase">Hardness</dt>
                      <dd className="text-ink mt-1 text-sm font-medium">{hardness}</dd>
                    </div>
                  </dl>
                  <p className="text-ink-3 mt-3 text-sm leading-relaxed">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className="bg-band py-[70px]">
        <div className={WRAP}>
          <Head eyebrow="03 · How an order runs" title="From your drawing to packed parts">
            Compound mixing, mould making and pressing happen on one site, so one team answers for the finished part.
          </Head>
          <ol className="grid gap-4 lg:grid-cols-2">
            {STEPS.map(([name, text], i) => (
              <li key={name} className="border-line bg-surface-3 rounded-card flex gap-4 border p-5">
                <span className="text-accent-400 bg-accent-400/10 grid size-9 shrink-0 place-items-center rounded-lg font-mono text-xs font-bold">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-ink text-sm font-semibold">{name}</h3>
                  <p className="text-ink-4 mt-1.5 text-sm leading-relaxed">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="quality" className="bg-surface py-[70px]">
        <div className={WRAP}>
          <Head eyebrow="04 · Quality" title="What gets tested, and to which standard">
            Our ISO 9001:2015 certificate covers moulded parts. Every batch is weighed and function-checked before it leaves.
          </Head>
          <div className="border-line bg-surface-3 rounded-card grid gap-x-12 gap-y-6 border p-6 md:p-10 lg:grid-cols-2">
            {TESTS.map(([caption, rows]) => (
              <table key={caption} className="w-full text-sm">
                <caption className="text-eyebrow text-accent-400 mb-3 text-left font-mono uppercase">{caption}</caption>
                <tbody>
                  {rows.map(([test, method]) => (
                    <tr key={test} className="border-line border-t">
                      <th scope="row" className="text-ink-2 py-2.5 pr-4 text-left font-normal">{test}</th>
                      <td className="text-ink-4 py-2.5 text-right font-mono text-xs">{method}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ))}
          </div>
        </div>
      </section>

      <section id="lead-times" className="bg-band py-[70px]">
        <div className={WRAP}>
          <Head eyebrow="05 · Lead times and delivery" title="How long it takes">
            Give the delivery city in your enquiry. If you are buying from abroad, give the country, the port and the Incoterm you want.
          </Head>
          <div className="grid items-stretch gap-6 lg:grid-cols-2">
            <div className="border-line bg-surface-2 rounded-card divide-line divide-y overflow-hidden border">
              {TIMES.map(([name, note, time]) => (
                <div key={name} className="flex items-center justify-between gap-6 px-6 py-4">
                  <div>
                    <p className="text-ink text-sm font-semibold">{name}</p>
                    <p className="text-ink-4 mt-0.5 text-xs">{note}</p>
                  </div>
                  <p className="text-accent-400 shrink-0 text-lg font-bold whitespace-nowrap">{time}</p>
                </div>
              ))}
            </div>
            <figure className="border-line rounded-card relative aspect-[4/3] overflow-hidden border lg:aspect-auto">
              <Image src={`${IMG}/plant.jpg`} alt="Entrance of the Margo Rubber Products building in Vilholi, Nashik" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
              <figcaption className="bg-canvas/75 text-ink-2 absolute bottom-3 left-3 rounded-full px-4 py-1.5 text-xs backdrop-blur">
                Margo Rubber Products, Vilholi, Nashik
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section id="faq" className="bg-surface py-[70px]">
        <div className={WRAP}>
          <div className="mx-auto max-w-[860px]">
            <Head eyebrow="06 · Questions" title="Before you send a drawing">
              The things buyers ask first about moulds, quantities and materials.
            </Head>
            <div className="space-y-3">
              {FAQ.map(([q, a]) => (
                <details key={q} className="group rounded-card border-line bg-surface-3 open:border-accent-400/40 border open:bg-[#020909]">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left [&::-webkit-details-marker]:hidden">
                    <h3 className="text-ink text-sm font-medium">{q}</h3>
                    <span className="border-line text-ink-3 group-open:bg-accent-400 group-open:text-canvas grid size-6 shrink-0 place-items-center rounded-md border text-sm group-open:border-transparent" aria-hidden="true">
                      <span className="group-open:hidden">+</span>
                      <span className="hidden group-open:inline">−</span>
                    </span>
                  </summary>
                  <p className="text-ink-4 px-5 pb-5 text-sm leading-relaxed">{a}</p>
                </details>
              ))}
            </div>
            <p className="text-ink-4 mt-8 text-sm">Read more:</p>
            <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-3">
              {GUIDES.map(([name, href]) => (
                <li key={href}>
                  <Link href={href} className="text-accent-400 text-sm font-medium">{name} →</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="quote" className="bg-band scroll-mt-24 py-[70px]">
        <div className={WRAP}>
          <div className="mb-12 text-center">
            <div className="flex items-center justify-center gap-4">
              <span aria-hidden="true" className="bg-accent-400 h-px w-8" />
              <span className="text-eyebrow text-accent-400 font-mono uppercase">Get started</span>
              <span aria-hidden="true" className="bg-accent-400 h-px w-8" />
            </div>
            <h2 className="text-h1 mt-4">
              Request a <span className="text-accent-400">Quotation</span>
            </h2>
            <p className="text-ink-4 mx-auto mt-4 max-w-[62ch] text-sm leading-relaxed">
              Only your name and email are required. A drawing and a quantity get you a firmer price. We reply within one business day (IST).
            </p>
          </div>
          <div className="grid gap-8 lg:grid-cols-[383px_1fr]">
            <div className="space-y-6">
              <div className="border-line rounded-card border bg-[#13161B] p-6">
                <h3 className="text-ink text-base font-semibold">Direct Contact</h3>
                <dl className="mt-5 space-y-5">
                  <div>
                    <dt className={LABEL}>Email</dt>
                    <dd className="text-ink mt-1 text-sm font-medium"><a href="mailto:info@margorubber.in">info@margorubber.in</a></dd>
                  </div>
                  <div>
                    <dt className={LABEL}>Phone</dt>
                    <dd className="text-ink mt-1 text-sm font-medium"><a href="tel:+919665579276">+91 96655 79276</a></dd>
                    <dd className="text-ink-4 mt-0.5 text-xs">Sunday to Friday, 9:30 am to 6:30 pm IST</dd>
                  </div>
                  <div>
                    <dt className={LABEL}>Address</dt>
                    <dd className="text-ink mt-1 text-sm font-medium">
                      Margo Rubber Products, SRNO. 4494/10, behind Furniture Stop, opposite Samarth Dies, Vilholi, Nashik, Maharashtra 422010, India
                    </dd>
                  </div>
                </dl>
              </div>
              <div className="rounded-card border border-[#16323A] bg-[#0C161A] p-6">
                <h3 className="text-ink text-base font-semibold">Our Quote Promise</h3>
                <ul className="mt-4 space-y-3">
                  {[
                    "Acknowledgement within one business day",
                    "Quotation and feasibility report inside 48 hours",
                    "Compound recommended for your working conditions",
                    "Design-for-manufacture review at no cost",
                  ].map((t) => (
                    <li key={t} className="text-ink-2 flex items-center gap-2.5 text-sm">
                      <span className="text-accent-400 shrink-0" aria-hidden="true">⊘</span>
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <EnquiryForm source="custom-moulded-rubber-parts" className="border-line rounded-card border bg-[#13171C] p-6 md:p-8">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Full name *" name="name" autoComplete="name" required placeholder="Your name" />
                <Field label="Work email *" name="email" type="email" autoComplete="email" required placeholder="you@company.com" />
                <Field label="Company" name="company" autoComplete="organization" placeholder="Company name" />
                <Field label="Country" name="country" autoComplete="country-name" placeholder="India" />
                <Field label="Phone" name="phone" type="tel" autoComplete="tel" placeholder="With country code" />
                <Field label="Quantity per year" name="quantity" placeholder="e.g. 50,000 pieces" />
                <Choice label="Part type" name="product" first="Choose a part" options={[...PARTS.slice(0, 7).map(([name]) => name), "Another moulded part"]} />
                <Choice label="Material" name="material" first="Not sure, please advise" options={MATERIALS.map(([, , name]) => name)} />
                <AttachmentField
                  label="Attach drawing (optional)"
                  hint="PDF, DWG, DXF, STEP, IGES or image, max 10MB"
                  className="sm:col-span-2"
                />
                <label className="sm:col-span-2">
                  <span className={LABEL}>About the part</span>
                  <textarea name="message" rows={4} placeholder="What it touches, working temperature, hardness, delivery city or port" className={INPUT} />
                </label>
              </div>
              <EnquiryStatus />
              <EnquirySubmit className="bg-accent-400 text-canvas hover:opacity-90 mt-7 w-full rounded-cta px-6 py-3.5 text-sm font-semibold transition-colors">
                ➤ Submit Quote Request
              </EnquirySubmit>
            </EnquiryForm>
          </div>
        </div>
      </section>
    </>
  );
}
