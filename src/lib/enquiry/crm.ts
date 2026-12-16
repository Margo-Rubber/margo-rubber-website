import type { AttachmentRef } from "./attachment-ref";
import type { MappedEnquiry } from "./sources";

/**
 * THE SALES CRM
 *
 * Puts the enquiry, and the drawing attached to it, on a lead in Margo's CRM,
 * so the sales person sees it without opening the desk. Two calls, both made
 * by this server (CRM repo: docs/runbooks/lead-files.md):
 *
 *   1. the enquiry. The CRM finds the open lead by phone, then email, or makes
 *      one, and answers with an address for the files. `ref` is our enquiry id:
 *      sending the same one again changes nothing, which makes a retry safe.
 *   2. the file, fetched from Cloudinary with a link only this server can sign.
 *
 * Runs after the visitor has their answer, and never fails the enquiry: it is
 * already stored and emailed. `crm_synced_at` staying null is how a miss shows.
 *
 * DEGRADATION. Without CRM_LEAD_KEY it does nothing.
 */

const CRM_API = "https://api.crm.3rdshade.com";

/** Email-only captures: no product, nothing to quote, so not a lead to call in 15 minutes. */
const NOT_LEADS: readonly MappedEnquiry["source"][] = ["catalogue", "about"];

export function isCrmConfigured(): boolean {
  return Boolean(process.env.CRM_LEAD_KEY);
}

/** What the CRM accepts, cut to its limits: an over-long field would refuse the whole enquiry. */
export function crmLead(enquiry: MappedEnquiry, ref: string, attachment?: { originalFilename: string }) {
  const { raw } = enquiry;
  // Fields with no column of their own (industry, incoterm, notes) still say something useful.
  const known = new Set([enquiry.name, enquiry.company, enquiry.email, enquiry.phone, enquiry.country, enquiry.product, enquiry.quantity, enquiry.message].map((v) => v?.trim().toLowerCase()));
  const extra = Object.entries(raw)
    .filter(([, v]) => v.trim() !== "" && !known.has(v.trim().toLowerCase()))
    .map(([k, v]) => `${k.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase())}: ${v.trim()}`);
  const message = [
    enquiry.product && `Product: ${enquiry.product}`,
    enquiry.quantity && `Quantity: ${enquiry.quantity}`,
    enquiry.country && `Country: ${enquiry.country}`,
    // named here too, so the lead shows a file was sent even if the file itself does not get through
    attachment && `Attached file: ${attachment.originalFilename}`,
    ...extra,
    enquiry.message,
  ].filter(Boolean).join("\n");
  return {
    ref,
    name: enquiry.name?.slice(0, 120),
    phone: enquiry.phone?.slice(0, 40),
    email: enquiry.email.slice(0, 160),
    company: enquiry.company?.slice(0, 120),
    message: message.slice(0, 2000) || undefined,
    page: enquiry.page.slice(0, 200),
  };
}

/** One more try after a network error or a 5xx; a refusal (4xx) would only be refused again. */
async function send(url: string, init: () => RequestInit): Promise<Response> {
  for (let last = false; ; last = true) {
    try {
      const res = await fetch(url, init());
      if (res.status < 500 || last) return res;
    } catch (err) {
      if (last) throw err;
    }
    await new Promise((r) => setTimeout(r, 1_000));
  }
}

export async function sendToCrm(
  enquiry: MappedEnquiry,
  extra: { enquiryId?: string; attachment?: AttachmentRef; downloadUrl?: string | null },
): Promise<{ synced: boolean }> {
  const key = process.env.CRM_LEAD_KEY;
  if (!key || NOT_LEADS.includes(enquiry.source)) return { synced: false };
  const base = (process.env.CRM_API_URL || CRM_API).replace(/\/+$/, "");

  try {
    const lead = JSON.stringify(crmLead(enquiry, extra.enquiryId ?? crypto.randomUUID(), extra.attachment));
    const res = await send(`${base}/hooks/website-leads/margo`, () => ({
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: lead,
      signal: AbortSignal.timeout(10_000),
    }));
    if (!res.ok) {
      console.error("[enquiry] CRM refused the enquiry:", res.status);
      return { synced: false };
    }
    if (!extra.attachment) return { synced: true };

    const { upload_path } = (await res.json()) as { upload_path: string | null };
    if (!upload_path || !extra.downloadUrl) throw new Error("no upload address");
    const file = await fetch(extra.downloadUrl, { signal: AbortSignal.timeout(20_000) });
    if (!file.ok) throw new Error(`download ${file.status}`);
    const blob = await file.blob();
    const up = await send(`${base}${upload_path}`, () => {
      const form = new FormData();
      form.append("file", blob, extra.attachment!.originalFilename);
      return { method: "POST", body: form, signal: AbortSignal.timeout(30_000) };
    });
    if (!up.ok) throw new Error(`upload ${up.status}`);
    return { synced: true };
  } catch (err) {
    // The message is about the transfer only: no name, email or phone in the logs.
    console.error("[enquiry] CRM sync incomplete:", err instanceof Error ? err.message : err);
    return { synced: false };
  }
}
