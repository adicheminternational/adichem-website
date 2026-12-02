import { captureAttributionFromPageUrl, getAttributionPayload } from "./attribution";
import { getSessionId, getVisitorId } from "./ids";

const apiBase = import.meta.env.VITE_SYNCKERJA_API_BASE?.trim() ?? "";
const token = import.meta.env.VITE_SYNCKERJA_SDK_TOKEN?.trim() ?? "";

export const SYNCKERJA_SESSION_NOT_READY = "SESSION_NOT_READY" as const;

type PostResult = {
  ok: boolean;
  status: number;
  data: Record<string, unknown>;
};

let currentPageViewId: string | null = null;
let trafficSessionPromise: Promise<string | null> | null = null;
let heartbeatActiveMs = 0;
let heartbeatScrollMax = 0;
let heartbeatLastTick = Date.now();

function isConfigured(): boolean {
  return Boolean(apiBase && token);
}

function resetTrafficSessionBootstrap(): void {
  currentPageViewId = null;
  trafficSessionPromise = null;
}

async function parseJsonResponse(response: Response): Promise<Record<string, unknown>> {
  try {
    return (await response.json()) as Record<string, unknown>;
  } catch {
    return {};
  }
}

/** Bearer auth required — use fetch + keepalive, never sendBeacon. */
async function postJson(
  path: string,
  body: Record<string, unknown>,
  options?: { keepalive?: boolean },
): Promise<PostResult | null> {
  if (!isConfigured()) {
    console.info("[synckerja] skipped — set VITE_SYNCKERJA_API_BASE and VITE_SYNCKERJA_SDK_TOKEN");
    return null;
  }

  try {
    const response = await fetch(`${apiBase}${path}`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
      keepalive: Boolean(options?.keepalive),
    });

    const data = await parseJsonResponse(response);
    if (!response.ok) {
      console.warn("[synckerja] request failed", path, response.status, data.code ?? data.error);
    }
    return { ok: response.ok, status: response.status, data };
  } catch (error) {
    console.warn("[synckerja] network error", path, error);
    return null;
  }
}

function isSessionNotReady(data: Record<string, unknown>): boolean {
  return data.code === SYNCKERJA_SESSION_NOT_READY;
}

export function getCurrentPageViewId(): string | null {
  return currentPageViewId;
}

export function updateHeartbeatScrollMax(pct: number): void {
  heartbeatScrollMax = Math.max(heartbeatScrollMax, Math.min(100, Math.round(pct)));
}

export async function trackPageView(pageUrl = window.location.href): Promise<string | null> {
  captureAttributionFromPageUrl(pageUrl);
  const attribution = getAttributionPayload();

  const result = await postJson("/api/v1/traffic-logs", {
    session_id: getSessionId(),
    visitor_id: getVisitorId(),
    page_url: pageUrl,
    referrer: document.referrer || null,
    ...attribution,
  });

  heartbeatActiveMs = 0;
  heartbeatScrollMax = 0;
  heartbeatLastTick = Date.now();

  if (!result?.ok) {
    return null;
  }

  const pageViewId = typeof result.data.page_view_id === "string" ? result.data.page_view_id : null;
  if (pageViewId) {
    currentPageViewId = pageViewId;
    return pageViewId;
  }

  if (import.meta.env.DEV) {
    console.warn("[synckerja] traffic-logs ok without page_view_id");
  }
  return null;
}

/** Ensure traffic-logs succeeded (page_view_id) before click-events / wa-link-clicks. */
export async function ensureTrafficSession(pageUrl?: string): Promise<boolean> {
  if (currentPageViewId) return true;

  const href = pageUrl ?? (typeof window !== "undefined" ? window.location.href : "/");
  if (!trafficSessionPromise) {
    trafficSessionPromise = trackPageView(href).then((pageViewId) => {
      if (!pageViewId) {
        trafficSessionPromise = null;
      }
      return pageViewId;
    });
  }

  await trafficSessionPromise;
  return Boolean(currentPageViewId);
}

function withCurrentPageViewId(body: Record<string, unknown>): Record<string, unknown> {
  if (currentPageViewId) {
    return { ...body, page_view_id: currentPageViewId };
  }
  const next = { ...body };
  delete next.page_view_id;
  return next;
}

async function postWithSessionRetry(
  path: string,
  body: Record<string, unknown>,
  bootstrapPageUrl?: string,
): Promise<PostResult | null> {
  const ready = await ensureTrafficSession(bootstrapPageUrl);
  if (!ready) return null;

  let result = await postJson(path, withCurrentPageViewId(body));
  if (!result) return null;

  if (result.status === 422 && isSessionNotReady(result.data)) {
    resetTrafficSessionBootstrap();
    const retryReady = await ensureTrafficSession(bootstrapPageUrl);
    if (!retryReady) return result;
    result = await postJson(path, withCurrentPageViewId(body));
  }

  return result;
}

export async function trackClick(trackKey: string, path = window.location.pathname): Promise<void> {
  const bootstrapUrl =
    typeof window !== "undefined" ? `${window.location.origin}${path || "/"}` : path;
  await postWithSessionRetry(
    "/api/v1/click-events",
    {
      session_id: getSessionId(),
      visitor_id: getVisitorId(),
      path: path || "/",
      track_key: trackKey,
    },
    bootstrapUrl,
  );
}

export async function trackWhatsAppClick(targetUrl: string, targetPhone: string): Promise<void> {
  const path = typeof window !== "undefined" ? window.location.pathname : "/";
  const bootstrapUrl =
    typeof window !== "undefined" ? `${window.location.origin}${path || "/"}` : path;
  await postWithSessionRetry(
    "/api/v1/wa-link-clicks",
    {
      session_id: getSessionId(),
      visitor_id: getVisitorId(),
      path: path || "/",
      target_url: targetUrl,
      target_phone: targetPhone,
    },
    bootstrapUrl,
  );
}

export async function trackHeartbeat(finalize = false): Promise<void> {
  if (!currentPageViewId) return;

  const now = Date.now();
  heartbeatActiveMs += Math.max(0, now - heartbeatLastTick);
  heartbeatLastTick = now;

  await postJson(
    "/api/v1/page-views/heartbeat",
    {
      page_view_id: currentPageViewId,
      active_ms: heartbeatActiveMs,
      scroll_max_pct: heartbeatScrollMax,
      ended_at: finalize ? new Date().toISOString() : null,
    },
    { keepalive: finalize },
  );
}

/** Vialdi parity: kosongkan `?text=` jika pesan kosong. */
export function buildWhatsAppUrl(phone: string, message: string): string {
  const clean = phone.replace(/[^\d]/g, "");
  const base = `https://wa.me/${clean}`;
  const t = message.trim();
  if (!t) return base;
  return `${base}?text=${encodeURIComponent(t)}`;
}
