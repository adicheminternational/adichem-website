const ATTRIBUTION_KEY = "synckerja_first_touch_attribution";

export const ATTRIBUTION_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
  "fbclid",
  "msclkid",
  "gbraid",
  "wbraid",
] as const;

export type AttributionKey = (typeof ATTRIBUTION_KEYS)[number];
export type AttributionPayload = Partial<Record<AttributionKey, string>>;

function parseAttributionFromSearch(search: string): AttributionPayload {
  const params = new URLSearchParams(search.startsWith("?") ? search : `?${search}`);
  const out: AttributionPayload = {};
  for (const key of ATTRIBUTION_KEYS) {
    const value = params.get(key)?.trim();
    if (value) out[key] = value;
  }
  return out;
}

function readStoredAttribution(): AttributionPayload {
  try {
    const raw = sessionStorage.getItem(ATTRIBUTION_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== "object") return {};
    const out: AttributionPayload = {};
    for (const key of ATTRIBUTION_KEYS) {
      const value = (parsed as Record<string, unknown>)[key];
      if (typeof value === "string" && value.trim()) out[key] = value.trim();
    }
    return out;
  } catch {
    return {};
  }
}

/** Merge first-touch: existing values stick; new non-empty keys fill gaps or update empty slots. */
export function persistAttribution(params: AttributionPayload): void {
  if (!params || !Object.keys(params).length) return;
  try {
    const next = { ...readStoredAttribution() };
    for (const key of ATTRIBUTION_KEYS) {
      const value = params[key]?.trim();
      if (value && !next[key]) next[key] = value;
    }
    sessionStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(next));
  } catch {
    /* ignore quota / private mode */
  }
}

/**
 * First-touch UTM + click IDs for this tab.
 * Always re-reads current URL so a fresh attributed landing can fill empty keys.
 */
export function getAttributionPayload(): AttributionPayload {
  if (typeof window === "undefined") return {};
  const fromUrl = parseAttributionFromSearch(window.location.search);
  if (Object.keys(fromUrl).length) persistAttribution(fromUrl);
  return readStoredAttribution();
}

/** Capture attribution from an absolute page URL (e.g. full landing href). */
export function captureAttributionFromPageUrl(pageUrl: string): void {
  if (typeof window === "undefined") return;
  try {
    const fromPage = parseAttributionFromSearch(new URL(pageUrl, window.location.origin).search);
    if (Object.keys(fromPage).length) persistAttribution(fromPage);
  } catch {
    /* ignore invalid href */
  }
}
