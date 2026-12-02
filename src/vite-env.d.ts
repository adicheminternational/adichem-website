/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SYNCKERJA_API_BASE?: string;
  readonly VITE_SYNCKERJA_SDK_TOKEN?: string;
  readonly VITE_WHATSAPP_PHONE?: string;
  readonly VITE_SUPABASE_URL?: string;
  readonly VITE_SUPABASE_ANON_KEY?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
