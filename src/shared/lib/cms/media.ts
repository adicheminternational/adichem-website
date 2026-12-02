import { getSupabase, getSupabaseEnv } from "../supabase";

const BUCKET = "blog-media";

export function resolveCoverUrl(
  path: string | null | undefined,
  fallbackUrl?: string | null,
): string | null {
  if (fallbackUrl?.trim()) return fallbackUrl.trim();
  if (!path?.trim()) return null;
  const env = getSupabaseEnv();
  if (!env) return null;
  return `${env.url}/storage/v1/object/public/${BUCKET}/${path.replace(/^\//, "")}`;
}

export async function uploadBlogImage(file: File, userId: string): Promise<string> {
  const supabase = getSupabase();
  if (!supabase) throw new Error("Supabase is not configured");

  const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
  const safeExt = ["jpg", "jpeg", "png", "webp", "gif"].includes(ext) ? ext : "jpg";
  const path = `${userId}/${crypto.randomUUID()}.${safeExt}`;

  const { error } = await supabase.storage.from(BUCKET).upload(path, file, {
    cacheControl: "3600",
    upsert: false,
    contentType: file.type || undefined,
  });
  if (error) throw error;
  return path;
}
