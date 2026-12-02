import { trackHeartbeat, updateHeartbeatScrollMax } from "./client";

const INTERVAL_MS = 15_000;

let intervalId: number | null = null;
let started = false;

function readScrollMaxPct(): number {
  const doc = document.documentElement;
  const body = document.body;
  const scrollHeight = Math.max(doc.scrollHeight, body.scrollHeight, 1);
  const scrolled = window.scrollY + window.innerHeight;
  return Math.min(100, Math.round((scrolled / scrollHeight) * 100));
}

function onScroll(): void {
  updateHeartbeatScrollMax(readScrollMaxPct());
}

function onVisibilityChange(): void {
  if (document.visibilityState === "hidden") {
    void trackHeartbeat(true);
  }
}

function onPageHide(): void {
  void trackHeartbeat(true);
}

/** Start engagement heartbeat for the current page view (idempotent). */
export function startHeartbeat(): void {
  if (typeof window === "undefined" || started) return;
  started = true;

  updateHeartbeatScrollMax(readScrollMaxPct());
  window.addEventListener("scroll", onScroll, { passive: true });
  document.addEventListener("visibilitychange", onVisibilityChange);
  window.addEventListener("pagehide", onPageHide);

  intervalId = window.setInterval(() => {
    if (document.visibilityState === "visible") {
      updateHeartbeatScrollMax(readScrollMaxPct());
      void trackHeartbeat(false);
    }
  }, INTERVAL_MS);
}

/** Stop listeners and send a final heartbeat. */
export function stopHeartbeat(): void {
  if (typeof window === "undefined" || !started) return;

  if (intervalId !== null) {
    window.clearInterval(intervalId);
    intervalId = null;
  }

  window.removeEventListener("scroll", onScroll);
  document.removeEventListener("visibilitychange", onVisibilityChange);
  window.removeEventListener("pagehide", onPageHide);

  void trackHeartbeat(true);
  started = false;
}
