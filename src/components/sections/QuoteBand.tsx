"use client";

import { useState } from "react";
import { PRODUCT_GROUPS } from "@/content/routes";
import { autocompleteFor } from "@/lib/autocomplete";
import { Container } from "@/components/ui/Section";
import { EnquiryForm, EnquiryStatus, EnquirySubmit } from "@/components/forms/EnquiryForm";
import { AttachmentField } from "@/components/forms/AttachmentField";
import { accented } from "@/components/ui/Emphasis";

/* ────────────────────────────────────────────────────────────────────────
   REQUEST A QUOTE — closing band
   Measured: left column 383px, gutter 33px, form panel 799px.
   contact card #13161B · promise card #0C161A w/ accent border
   form panel #13171C · input fill #0F1116
   ──────────────────────────────────────────────────────────────────────── */
/**
 * Fix 6 (handover, 29 Dec 2026): only full name and work email are
 * required. Everything else on the form is optional.
 */
const REQUIRED = new Set(["name", "email"]);

/** The material drop-down: the eight compounds, by the names the new custom-parts page uses. */
const MATERIALS = [
  "EPDM",
  "Nitrile (NBR)",
  "Fluoroelastomer (FKM)",
  "Silicone (VMQ)",
  "Ethylene acrylic (AEM)",
  "Neoprene (CR)",
  "Natural rubber (NR)",
  "Styrene-butadiene (SBR)",
];

const CONTACT_ICON: Record<string, React.ReactNode> = {
  phone: <path d="M4 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L14 13l5 2v4a1 1 0 0 1-1 1A15 15 0 0 1 3 5a1 1 0 0 1 1-1z" />,
  email: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
  address: (
    <>
      <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
};

export function QuoteBand({
  eyebrow,
  heading,
  body,
  contactHeading,
  contacts,
  promiseHeading,
  promises,
  fields,
  submitLabel,
  attachLabel,
  attachHint,
  defaultPart,
  formId,
  note,
}: {
  /** A line under the heading's body, such as the link to custom moulded parts. */
  note?: React.ReactNode;
  /**
   * On a product or industry page: the part (or industry) the page is about.
   * The product drop-down becomes a text field pre-filled with it, which the
   * buyer can edit (3rd Shade change plan, ticket 1, 28 Dec 2026).
   */
  defaultPart?: string;
  /** The form's own id, so a page with a catalogue form too has two distinct ids. */
  formId?: string;
  eyebrow: string;
  heading: string;
  body?: string;
  contactHeading: string;
  contacts: { icon: string; label: string; value: string; note?: string }[];
  promiseHeading: string;
  promises: string[];
  fields: { name: string; label: string; placeholder: string; type: string; full: boolean }[];
  submitLabel: string;
  attachLabel?: string;
  attachHint?: string;
}) {
  const words = heading.split(" ");
  const accent = heading.includes("*") ? "" : words.pop();
  // The product dropdown, from the route registry: the fifteen categories
  // in their three groups, then "Not sure / other".
  const [product, setProduct] = useState("");

  return (
    <Container>
      <div className="mb-12 text-center">
        <div className="flex items-center justify-center gap-4">
          <span aria-hidden className="bg-accent-400 h-px w-8" />
          <span className="text-eyebrow text-accent-400 font-mono uppercase">
            {eyebrow}
          </span>
          <span aria-hidden className="bg-accent-400 h-px w-8" />
        </div>
        <h2 className="text-h1 mt-4">
          {accent ? (
            <>
              {words.join(" ")} <span className="text-accent-400">{accent}</span>
            </>
          ) : (
            accented(heading)
          )}
        </h2>
        {body && (
          <p className="text-ink-4 mx-auto mt-4 max-w-[62ch] text-sm leading-relaxed">
            {body}
          </p>
        )}
        {note}
      </div>

      <div className="grid gap-8 lg:grid-cols-[383px_1fr]">
        <div className="space-y-6">
          <div className="border-line rounded-card border bg-[#13161B] p-6">
            <h3 className="text-ink text-base font-semibold">
              {contactHeading}
            </h3>
            <ul className="mt-5 space-y-5">
              {contacts.map((c) => (
                <li key={c.label} className="flex gap-3.5">
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[#172A30]">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="text-accent-400 size-4"
                      aria-hidden
                    >
                      {CONTACT_ICON[c.icon]}
                    </svg>
                  </span>
                  <div>
                    <p className="text-eyebrow text-ink-4 font-mono uppercase">
                      {c.label}
                    </p>
                    <p className="text-ink mt-1 text-sm font-medium">
                      {c.value}
                    </p>
                    {c.note && (
                      <p className="text-ink-4 mt-0.5 text-xs">{c.note}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-card border border-[#16323A] bg-[#0C161A] p-6">
            <h3 className="text-ink text-base font-semibold">
              {promiseHeading}
            </h3>
            <ul className="mt-4 space-y-3">
              {promises.map((p) => (
                <li
                  key={p}
                  className="text-ink-2 flex items-center gap-2.5 text-sm"
                >
                  <span className="text-accent-400 shrink-0" aria-hidden>
                    ⊘
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <EnquiryForm
          source="products"
          id={formId}
          className="border-line rounded-card border bg-[#13171C] p-6 md:p-8"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            {fields.map((f) => (
              <label
                key={f.label}
                className={f.full ? "sm:col-span-2" : undefined}
              >
                <span className="text-eyebrow text-ink-4 font-mono uppercase">
                  {f.label}
                </span>
                {/* Every control carries its field name: FormData reads the
                    DOM, and an input without a name posts nothing. */}
                {f.type === "textarea" ? (
                  <textarea
                    name={f.name}
                    rows={4}
                    required={REQUIRED.has(f.name)}
                    placeholder={f.placeholder}
                    className="border-line text-ink placeholder:text-ink-4 focus:border-accent-400 mt-2 w-full rounded-lg border bg-[#0F1116] px-4 py-3 text-sm"
                  />
                ) : f.type === "select" && defaultPart !== undefined ? (
                  <input
                    name={f.name}
                    type="text"
                    required={REQUIRED.has(f.name)}
                    defaultValue={defaultPart}
                    placeholder={f.placeholder}
                    className="border-line text-ink placeholder:text-ink-4 focus:border-accent-400 mt-2 w-full rounded-lg border bg-[#0F1116] px-4 py-3 text-sm"
                  />
                ) : f.type === "select" && f.name === "material" ? (
                  <select
                    name={f.name}
                    defaultValue=""
                    className="border-line text-ink focus:border-accent-400 mt-2 w-full rounded-lg border bg-[#0F1116] px-4 py-3 text-sm"
                  >
                    <option value="">{f.placeholder}</option>
                    {MATERIALS.map((m) => (
                      <option key={m}>{m}</option>
                    ))}
                  </select>
                ) : f.type === "select" ? (
                  <select
                    name={f.name}
                    required={REQUIRED.has(f.name)}
                    value={product}
                    onChange={(e) => setProduct(e.target.value)}
                    className={`border-line focus:border-accent-400 mt-2 w-full rounded-lg border bg-[#0F1116] px-4 py-3 text-sm ${product ? "text-ink" : "text-ink-4"}`}
                  >
                    <option value="" disabled>
                      {f.placeholder}
                    </option>
                    {PRODUCT_GROUPS.map((g) => (
                      <optgroup key={g.label} label={g.label}>
                        {g.items.map((p) => (
                          <option key={p.slug} value={p.label}>
                            {p.label}
                          </option>
                        ))}
                      </optgroup>
                    ))}
                    <option value="Not sure / other">Not sure / other</option>
                  </select>
                ) : (
                  <input
                    name={f.name}
                    type={f.type}
                    autoComplete={autocompleteFor(f.name)}
                    required={REQUIRED.has(f.name)}
                    placeholder={f.placeholder}
                    className="border-line text-ink placeholder:text-ink-4 focus:border-accent-400 mt-2 w-full rounded-lg border bg-[#0F1116] px-4 py-3 text-sm"
                  />
                )}
              </label>
            ))}
            {/* The attachment field (sheet 02 §11): the same live upload as
                the homepage and /contact forms. */}
            {attachLabel && <AttachmentField label={attachLabel} hint={attachHint} className="sm:col-span-2" />}
          </div>

          <EnquirySubmit className="bg-accent-400 text-canvas hover:opacity-90 mt-7 w-full rounded-cta px-6 py-3.5 text-sm font-semibold transition-colors">
            ➤ {submitLabel}
          </EnquirySubmit>
          <EnquiryStatus />
        </EnquiryForm>
      </div>
    </Container>
  );
}
