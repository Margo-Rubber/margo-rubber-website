/**
 * MIGRATION — footer social links (18 Dec 2026, re-audit fix n6).
 *
 *   node --experimental-strip-types --env-file=.env.local scripts/migrations/2026-12-18-footer-social.mts           (dry run)
 *   node --experimental-strip-types --env-file=.env.local scripts/migrations/2026-12-18-footer-social.mts --write
 *
 * The footer document carries empty hrefs, so no social icon shows. YouTube
 * and LinkedIn are Margo's confirmed profiles (both in Organization.sameAs).
 * Twitter stays empty: no account exists. Only an empty href is filled.
 */
import { createClient } from "@sanity/client";

const write = process.argv.includes("--write");
const token = process.env.SANITY_WRITE_TOKEN;
if (!token) throw new Error("SANITY_WRITE_TOKEN is not set — run with --env-file=.env.local");
const client = createClient({ projectId: "jyg2beas", dataset: "production", apiVersion: "2024-01-01", token, useCdn: false, perspective: "raw" });

const HREF: Record<string, string> = {
  youtube: "https://www.youtube.com/@margorubberproducts",
  linkedin: "https://www.linkedin.com/company/margo-rubber-products/",
};

const doc = await client.getDocument<{ _id: string; social: { _key: string; icon: string; href: string }[] }>("siteFooter-footer");
if (!doc) throw new Error("siteFooter-footer not found");

let patch = client.patch(doc._id);
let n = 0;
for (const s of doc.social) {
  const to = HREF[s.icon];
  if (!to) continue;
  if (s.href) {
    console.log(`skip ${s.icon}: already ${s.href}`);
    continue;
  }
  console.log(`${s.icon}: "" -> ${to}`);
  patch = patch.set({ [`social[_key=="${s._key}"].href`]: to });
  n++;
}
if (write && n) {
  await patch.commit();
  console.log(`written ${n}`);
} else console.log(write ? "nothing to write" : "dry run");
