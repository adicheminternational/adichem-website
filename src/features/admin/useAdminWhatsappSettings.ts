import { useCallback, useEffect, useState } from "react";
import {
  fetchHomeFloatingWhatsappSettings,
  nationalFromStored,
  sanitizeNationalInput,
  saveHomeFloatingWhatsappSettings,
  toStoredPhoneDigits,
} from "../../shared/lib/cms";
import { useIsMobile } from "../../shared/lib/media-query";
import type { AdminWhatsappSettingsViewProps } from "./types";
import { useAdminCopy } from "./useAdminCopy";

export function useAdminWhatsappSettings(): AdminWhatsappSettingsViewProps & { isMobile: boolean } {
  const isMobile = useIsMobile();
  const { floatingWhatsapp: t } = useAdminCopy();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [isEnabled, setIsEnabled] = useState(false);
  const [phoneNationalInput, setPhoneNationalInput] = useState("");
  const [prefill, setPrefill] = useState("");

  const load = useCallback(() => {
    setLoading(true);
    setError(null);
    void fetchHomeFloatingWhatsappSettings()
      .then((row) => {
        if (!row) {
          setIsEnabled(false);
          setPhoneNationalInput("");
          setPrefill("");
          return;
        }
        setIsEnabled(row.is_enabled);
        setPhoneNationalInput(nationalFromStored(row.phone_digits));
        setPrefill(row.prefill_message ?? "");
      })
      .catch((e: unknown) => {
        setError(e instanceof Error ? e.message : t.loadError);
      })
      .finally(() => setLoading(false));
  }, [t.loadError]);

  useEffect(() => {
    load();
  }, [load]);

  const onSave = () => {
    setSaving(true);
    setError(null);
    setNotice(null);
    const phone_digits = toStoredPhoneDigits(phoneNationalInput);
    if (isEnabled && (!phone_digits || phone_digits.length < 8 || phone_digits.length > 15)) {
      setSaving(false);
      setError(t.phoneRequired);
      return;
    }
    if (prefill.length > 2000) {
      setSaving(false);
      setError(t.prefillTooLong);
      return;
    }
    void saveHomeFloatingWhatsappSettings({
      is_enabled: isEnabled,
      phone_digits,
      prefill_message: prefill,
    })
      .then(() => {
        setNotice(t.saved);
        load();
      })
      .catch((e: unknown) => {
        setError(e instanceof Error ? e.message : t.loadError);
      })
      .finally(() => setSaving(false));
  };

  return {
    isMobile,
    copy: t,
    loading,
    saving,
    error,
    notice,
    isEnabled,
    phoneNationalInput,
    prefill,
    onEnabledChange: setIsEnabled,
    onPhoneChange: (value) => setPhoneNationalInput(sanitizeNationalInput(value)),
    onPrefillChange: setPrefill,
    onSave,
  };
}
