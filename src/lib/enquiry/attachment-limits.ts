/**
 * What the enquiry forms accept for an attachment, with no dependencies.
 *
 * Kept apart from attachment-ref.ts because that file imports zod: the
 * upload field imported these two constants from it, and that alone put the
 * whole of zod (~370 KB) into the first load of every page with a form
 * (3rd Shade fix 8, 3 Nov 2026).
 */

export const MAX_BYTES = 10 * 1024 * 1024;

/** What the form accepts: drawings (PDF, DWG, DXF, STEP, IGES) or an image, max 10MB (handover fix 2, 29 Dec 2026). */
export const ACCEPT = ".pdf,.dwg,.dxf,.step,.stp,.igs,.iges,image/*";

/** The sentence a refused file gets, wherever it is refused. */
export const REFUSED = "The file was not accepted. Please attach a PDF, DWG, DXF, STEP, IGES or image under 10 MB.";
