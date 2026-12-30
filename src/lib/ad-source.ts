/**
 * Which advert brought the visitor (handover fix 3, 29 Dec 2026).
 *
 * Google's click ids and the campaign tags arrive on the landing address
 * only. They are read once, on the first page load, and kept for the visit
 * so an enquiry sent three pages later still says which ad produced it. The
 * lead email prints them under "Where this came from".
 *
 * Held in sessionStorage as well as memory, so a full reload inside the
 * visit keeps them (the handover's memory-only version lost them). Nothing
 * leaves the browser until the visitor sends an enquiry, and only these
 * eight keys are kept, each cut to 300 characters.
 */

export const AD_KEYS = ["gclid", "gbraid", "wbraid", "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;

const STORE = "margo-ad-source";
let saved: Record<string, string> = {};

/** Call once when the site first loads in the browser, before any navigation. */
export function captureAdSource(search: string = window.location.search) {
  const params = new URLSearchParams(search);
  const found = AD_KEYS.flatMap((key) => {
    const value = params.get(key);
    return value ? [[key, value.slice(0, 300)] as const] : [];
  });
  if (found.length) {
    saved = Object.fromEntries(found);
    try {
      sessionStorage.setItem(STORE, JSON.stringify(saved));
    } catch {
      // Private mode or storage blocked: memory still covers this page view.
    }
  }
}

export function readAdSource(): Record<string, string> {
  if (Object.keys(saved).length) return saved;
  try {
    const stored = JSON.parse(sessionStorage.getItem(STORE) ?? "{}") as Record<string, unknown>;
    return Object.fromEntries(
      AD_KEYS.flatMap((key) => (typeof stored[key] === "string" ? [[key, (stored[key] as string).slice(0, 300)]] : [])),
    );
  } catch {
    return {};
  }
}
