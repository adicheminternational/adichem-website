import { useEffect, useState } from "react";
import {
  fetchHomeFloatingWhatsappSettings,
  type HomeFloatingWhatsappSettingsRow,
} from "./floatingWhatsappSettings";

/**
 * Muat pengaturan WA mengambang setelah idle — tidak ikut critical path (Vialdi parity).
 */
export function useDeferredHomeWhatsappSettings() {
  const [enabled, setEnabled] = useState(false);
  const [data, setData] = useState<HomeFloatingWhatsappSettingsRow | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const arm = () => setEnabled(true);
    if (typeof requestIdleCallback !== "undefined") {
      const id = requestIdleCallback(arm, { timeout: 3500 });
      return () => cancelIdleCallback(id);
    }
    const t = window.setTimeout(arm, 2000);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    let cancelled = false;
    setLoading(true);
    void fetchHomeFloatingWhatsappSettings()
      .then((row) => {
        if (!cancelled) {
          setData(row);
          setError(null);
        }
      })
      .catch((e: unknown) => {
        if (!cancelled) {
          setError(e instanceof Error ? e.message : "Failed to load");
          setData(null);
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [enabled, tick]);

  return {
    data,
    loading: !enabled || loading,
    error,
    reload: () => setTick((n) => n + 1),
  };
}
