import { getSupabase } from "../supabase";

/** Single-site Adichem (Vialdi memakai web_id per brand). */
export const HOME_FLOATING_WHATSAPP_WEB_ID = "adichem" as const;

export type HomeFloatingWhatsappSettingsRow = {
  web_id: string;
  is_enabled: boolean;
  phone_digits: string | null;
  prefill_message: string;
  updated_at: string;
};

const selectCols = "web_id, is_enabled, phone_digits, prefill_message, updated_at" as const;

export async function fetchHomeFloatingWhatsappSettings(): Promise<HomeFloatingWhatsappSettingsRow | null> {
  const supabase = getSupabase();
  if (!supabase) return null;

  const { data, error } = await supabase
    .from("home_floating_whatsapp_settings")
    .select(selectCols)
    .eq("web_id", HOME_FLOATING_WHATSAPP_WEB_ID)
    .maybeSingle();

  if (error) {
    console.warn("[cms] fetchHomeFloatingWhatsappSettings", error.message);
    return null;
  }
  return data as HomeFloatingWhatsappSettingsRow | null;
}

export type HomeFloatingWhatsappSettingsSave = {
  is_enabled: boolean;
  phone_digits: string | null;
  prefill_message: string;
};

export async function saveHomeFloatingWhatsappSettings(
  payload: HomeFloatingWhatsappSettingsSave,
): Promise<void> {
  const supabase = getSupabase();
  if (!supabase) throw new Error("Supabase is not configured");

  const { error } = await supabase.from("home_floating_whatsapp_settings").upsert(
    {
      web_id: HOME_FLOATING_WHATSAPP_WEB_ID,
      is_enabled: payload.is_enabled,
      phone_digits: payload.phone_digits,
      prefill_message: payload.prefill_message,
    },
    { onConflict: "web_id" },
  );
  if (error) throw error;
}

/** Hanya angka; kosong → null. */
export function normalizePhoneDigits(raw: string): string | null {
  const d = raw.replace(/\D/g, "");
  if (d.length === 0) return null;
  return d;
}

/** Vialdi parity: wa.me + text opsional. */
export function buildWaMeUrl(phoneDigits: string, prefillMessage: string): string {
  const base = `https://wa.me/${encodeURIComponent(phoneDigits)}`;
  const t = prefillMessage.trim();
  if (!t) return base;
  return `${base}?text=${encodeURIComponent(t)}`;
}

const ID_CC = "62";

/** Digit setelah +62 untuk tampilan / input (tanpa 0 di depan). */
export function nationalFromStored(phone_digits: string | null): string {
  if (!phone_digits) return "";
  let d = phone_digits.replace(/\D/g, "");
  if (d.startsWith(ID_CC)) d = d.slice(ID_CC.length);
  while (d.startsWith("0")) d = d.slice(1);
  return d;
}

/** Saat mengetik / paste: hanya angka, hilangkan 62 di depan jika ada, lalu 0 di depan. */
export function sanitizeNationalInput(raw: string): string {
  let d = raw.replace(/\D/g, "");
  if (d.startsWith(ID_CC)) d = d.slice(ID_CC.length);
  while (d.startsWith("0")) d = d.slice(1);
  return d;
}

export function toStoredPhoneDigits(nationalInput: string): string | null {
  const national = sanitizeNationalInput(nationalInput);
  return national.length > 0 ? normalizePhoneDigits(`${ID_CC}${national}`) : null;
}
