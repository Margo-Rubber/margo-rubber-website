/**
 * MIGRATION — replace the 15 page catalogues with the redesigned PDFs from
 * 3rd Shade (29 Dec 2026, "Website Catalogues - 15 new PDFs").
 *
 *   node --experimental-strip-types --env-file=.env.local scripts/migrations/2026-12-29-catalogue-pdfs.mts <folder of PDFs> [--write]
 *
 * Only the PDF changes: each page's `catalogue.file` reference moves from
 * the old asset to the new one. The old assets stay in Sanity (older links
 * may point at them, and a page can be put back). A file is used only when
 * its SHA-1 starts with the id 3rd Shade listed, and a page only when it
 * still points at the old id, so nothing else is touched. The full product
 * catalogue on /products is not part of this.
 */
import { createClient } from "@sanity/client";
import { createReadStream, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { join } from "node:path";

const dir = process.argv[2];
const write = process.argv.includes("--write");
if (!dir || dir.startsWith("--")) throw new Error("Give the folder that holds the 15 PDFs");
const token = process.env.SANITY_WRITE_TOKEN;
if (!token) throw new Error("SANITY_WRITE_TOKEN is not set — run with --env-file=.env.local");
const client = createClient({ projectId: "jyg2beas", dataset: "production", apiVersion: "2024-01-01", token, useCdn: false });

// [document, file, old id, new id] — the handover's table.
const SWAPS: [string, string, string, string][] = [
  ["industry-automotive", "Margo-Rubber-Automotive-Catalogue.pdf", "f6577fbc", "afca4161"],
  ["productCategory-extrusion", "Margo-Rubber-Extrusion-Profiles-Catalogue.pdf", "42ee6002", "b4370d93"],
  ["productCategory-sponge-foam-rubber", "Margo-Rubber-Sponge-Foam-Rubber-Catalogue.pdf", "28aee09e", "666f3d42"],
  ["industry-mining", "Margo-Rubber-Mining-Catalogue.pdf", "513a4871", "be2ae7e2"],
  ["industry-agriculture", "Margo-Rubber-Agriculture-Catalogue.pdf", "15709b16", "b77b10d7"],
  ["industry-oil-gas", "Margo-Rubber-Oil-Gas-Catalogue.pdf", "560e11bc", "fad25b69"],
  ["industry-transport", "Margo-Rubber-Transport-Rail-Marine-Catalogue.pdf", "f93b03d3", "016e1f87"],
  ["industry-electrical-electronics", "Margo-Rubber-Electrical-Electronics-Catalogue.pdf", "12e3f635", "b83a7fb4"],
  ["industry-pumps-valves", "Margo-Rubber-Pumps-Valves-Catalogue.pdf", "0ec25769", "45bfe499"],
  ["industry-food-beverage-pharma", "Margo-Rubber-Food-Beverage-Pharma-Catalogue.pdf", "c15c813b", "0a8c8e68"],
  ["industry-construction", "Margo-Rubber-Construction-Catalogue.pdf", "37613f79", "91d4dadd"],
  ["industry-ev-energy-storage-renewables", "Margo-Rubber-EV-Energy-Storage-Renewables-Catalogue.pdf", "9e1ecad8", "2dedc83a"],
  ["industry-hvac", "Margo-Rubber-HVAC-Catalogue.pdf", "a1f5877e", "f27ce3bf"],
  ["industry-medical-devices", "Margo-Rubber-Medical-Devices-Catalogue.pdf", "e19fec3e", "9e01f5cf"],
  ["industry-water-fluid-management", "Margo-Rubber-Water-Fluid-Management-Catalogue.pdf", "fa4f93a2", "959432e5"],
];

let done = 0, problems = 0;
for (const [id, file, oldId, newId] of SWAPS) {
  const path = join(dir, file);
  const sha = createHash("sha1").update(readFileSync(path)).digest("hex");
  if (!sha.startsWith(newId)) { problems++; console.log(`SKIP ${file}: SHA-1 ${sha.slice(0, 8)} is not the listed ${newId}`); continue; }
  const docs = await client.fetch<{ _id: string; _rev: string; ref?: string }[]>(
    `*[_id in [$id, "drafts." + $id]]{_id, _rev, "ref": catalogue.file.asset._ref}`, { id });
  if (!docs.length) { problems++; console.log(`SKIP ${id}: not found`); continue; }
  const target = `file-${sha}-pdf`;
  let assetId = target;
  if (write) {
    const asset = await client.assets.upload("file", createReadStream(path), { filename: file, contentType: "application/pdf" });
    assetId = asset._id;
    if (assetId !== target) { problems++; console.log(`SKIP ${id}: upload came back as ${assetId}`); continue; }
  }
  for (const d of docs) {
    if (d.ref === target) { console.log(`already  ${d._id}`); continue; }
    if (!d.ref?.startsWith(`file-${oldId}`)) { problems++; console.log(`CHECK BY HAND ${d._id}: points at ${d.ref}`); continue; }
    console.log(`${write ? "swapped" : "would swap"}  ${d._id}  ${oldId} → ${newId}  (${file})`);
    if (write) await client.patch(d._id).ifRevisionId(d._rev).set({ "catalogue.file.asset._ref": assetId }).commit();
    done++;
  }
}
console.log(`${done} page(s) ${write ? "swapped" : "to swap (dry run)"}${problems ? `, ${problems} problem(s)` : ""}`);
