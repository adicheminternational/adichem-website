import type { Locale } from "../i18n";
import { getSupabase } from "../supabase";
import type { CategoryRow, PostRow, PostStatus, TagRow } from "../supabase";
import { resolveCoverUrl } from "./media";
import {
  asJsonContent,
  emptyDoc,
  estimateReadMinutes,
  htmlFromJson,
  slugify,
} from "./serialize";
import { stripHiddenFromBodyHtml } from "./stripHiddenHtml";
import type { JSONContent } from "@tiptap/core";

export type SavePostMode = "draft" | "publish" | "schedule" | "archive";

export type LocalizedPost = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  bodyHtml: string;
  bodyJson: JSONContent;
  coverUrl: string | null;
  status: PostStatus;
  featured: boolean;
  readTimeMinutes: number;
  publishedAt: string | null;
  category: { id: string; slug: string; name: string } | null;
  updatedAt: string;
};

export type PostEditorDraft = {
  id?: string;
  slug: string;
  title: string;
  excerpt: string;
  status: PostStatus;
  featured: boolean;
  cover_image_path: string | null;
  cover_image_url: string | null;
  body_json: JSONContent;
  category_id: string | null;
  tag_ids: string[];
  published_at: string | null;
  scheduled_at: string | null;
};

type PostWithCategory = PostRow & {
  blog_categories: Pick<CategoryRow, "id" | "slug" | "name_id" | "name_en"> | null;
};

function localizePost(row: PostWithCategory, locale: Locale): LocalizedPost {
  const isEn = locale === "en";
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt,
    bodyHtml: row.body_html,
    bodyJson: asJsonContent(row.body_json),
    coverUrl: resolveCoverUrl(row.cover_image_path, row.cover_image_url),
    status: row.status,
    featured: row.featured,
    readTimeMinutes: row.read_time_minutes,
    publishedAt: row.published_at ?? row.scheduled_at,
    category: row.blog_categories
      ? {
          id: row.blog_categories.id,
          slug: row.blog_categories.slug,
          name: isEn
            ? row.blog_categories.name_en || row.blog_categories.name_id
            : row.blog_categories.name_id || row.blog_categories.name_en,
        }
      : null,
    updatedAt: row.updated_at,
  };
}

function isPubliclyReadable(row: Pick<PostRow, "status" | "published_at" | "scheduled_at">, now: number) {
  if (row.status === "published" && row.published_at) {
    return new Date(row.published_at).getTime() <= now;
  }
  if (row.status === "scheduled" && row.scheduled_at) {
    return new Date(row.scheduled_at).getTime() <= now;
  }
  return false;
}

const postSelect =
  "*, blog_categories ( id, slug, name_id, name_en )";

export async function fetchPublishedPosts(locale: Locale): Promise<LocalizedPost[]> {
  const supabase = getSupabase();
  if (!supabase) return [];

  const { data, error } = await supabase
    .from("posts")
    .select(postSelect)
    .in("status", ["published", "scheduled"])
    .order("published_at", { ascending: false, nullsFirst: false });

  if (error) {
    console.warn("[cms] fetchPublishedPosts", error.message);
    return [];
  }

  const now = Date.now();
  return ((data ?? []) as PostWithCategory[])
    .filter((row) => isPubliclyReadable(row, now))
    .sort((a, b) => {
      const aAt = new Date(a.published_at ?? a.scheduled_at ?? 0).getTime();
      const bAt = new Date(b.published_at ?? b.scheduled_at ?? 0).getTime();
      return bAt - aAt;
    })
    .map((row) => localizePost(row, locale));
}

export async function fetchPublishedPostBySlug(
  slug: string,
  locale: Locale,
): Promise<LocalizedPost | null> {
  const supabase = getSupabase();
  if (!supabase) return null;

  const { data, error } = await supabase
    .from("posts")
    .select(postSelect)
    .eq("slug", slug)
    .in("status", ["published", "scheduled"])
    .maybeSingle();

  if (error) {
    console.warn("[cms] fetchPublishedPostBySlug", error.message);
    return null;
  }
  if (!data) return null;
  const row = data as PostWithCategory;
  if (!isPubliclyReadable(row, Date.now())) return null;
  return localizePost(row, locale);
}

export async function fetchFeaturedPosts(
  locale: Locale,
  limit = 3,
): Promise<LocalizedPost[]> {
  const posts = await fetchPublishedPosts(locale);
  const featured = posts.filter((p) => p.featured);
  const pool = featured.length >= limit ? featured : [...featured, ...posts.filter((p) => !p.featured)];
  return pool.slice(0, limit);
}

export async function fetchAdminPosts(): Promise<PostRow[]> {
  const supabase = getSupabase();
  if (!supabase) return [];

  const { data, error } = await supabase
    .from("posts")
    .select("*")
    .order("updated_at", { ascending: false });

  if (error) {
    console.warn("[cms] fetchAdminPosts", error.message);
    return [];
  }
  return (data ?? []) as PostRow[];
}

export async function fetchAdminPost(id: string): Promise<PostEditorDraft | null> {
  const supabase = getSupabase();
  if (!supabase) return null;

  const { data, error } = await supabase.from("posts").select("*").eq("id", id).maybeSingle();
  if (error || !data) return null;

  const { data: tags } = await supabase
    .from("post_tags")
    .select("tag_id")
    .eq("post_id", id);

  const row = data as PostRow;
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt,
    status: row.status,
    featured: row.featured,
    cover_image_path: row.cover_image_path,
    cover_image_url: row.cover_image_url,
    body_json: asJsonContent(row.body_json),
    category_id: row.category_id,
    tag_ids: (tags ?? []).map((t) => (t as { tag_id: string }).tag_id),
    published_at: row.published_at,
    scheduled_at: row.scheduled_at,
  };
}

export async function fetchCategories(): Promise<CategoryRow[]> {
  const supabase = getSupabase();
  if (!supabase) return [];
  const { data, error } = await supabase.from("blog_categories").select("*").order("name_id");
  if (error) return [];
  return (data ?? []) as CategoryRow[];
}

export async function fetchTags(): Promise<TagRow[]> {
  const supabase = getSupabase();
  if (!supabase) return [];
  const { data, error } = await supabase.from("blog_tags").select("*").order("name_id");
  if (error) return [];
  return (data ?? []) as TagRow[];
}

export async function ensureDefaultCategory(): Promise<string | null> {
  const existing = await fetchCategories();
  if (existing[0]) return existing[0].id;

  const supabase = getSupabase();
  if (!supabase) return null;

  const { data, error } = await supabase
    .from("blog_categories")
    .insert({
      slug: "berita",
      name_id: "Berita",
      name_en: "News",
    })
    .select("id")
    .single();

  if (error) {
    console.warn("[cms] ensureDefaultCategory", error.message);
    return null;
  }
  return (data as { id: string }).id;
}

export function blankDraft(categoryId: string | null = null): PostEditorDraft {
  return {
    slug: "",
    title: "",
    excerpt: "",
    status: "draft",
    featured: false,
    cover_image_path: null,
    cover_image_url: null,
    body_json: emptyDoc,
    category_id: categoryId,
    tag_ids: [],
    published_at: null,
    scheduled_at: null,
  };
}

function toIsoOrNull(value: string | null): string | null {
  if (!value?.trim()) return null;
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return null;
  return d.toISOString();
}

function resolvePublishedAtOnPublish(
  publishedAtLocal: string | null,
  existingPublishedAt: string | null,
): string {
  const now = new Date();
  const pub = toIsoOrNull(publishedAtLocal);
  if (pub && new Date(pub).getTime() <= now.getTime()) return pub;
  if (existingPublishedAt?.trim()) return existingPublishedAt;
  return now.toISOString();
}

export async function savePost(
  draft: PostEditorDraft,
  userId: string,
  mode: SavePostMode,
): Promise<{
  id: string;
  slug: string;
  status: PostStatus;
  published_at: string | null;
  scheduled_at: string | null;
}> {
  const supabase = getSupabase();
  if (!supabase) throw new Error("Supabase is not configured");

  const titleForSlug = draft.title.trim() || "post";
  const slug = (draft.slug.trim() || slugify(titleForSlug) || `post-${Date.now()}`).toLowerCase();
  const bodyHtml = stripHiddenFromBodyHtml(htmlFromJson(draft.body_json));
  const readTime = estimateReadMinutes(bodyHtml);

  let nextStatus: PostStatus = draft.status;
  let publishedAt: string | null = null;
  let scheduledAt: string | null = null;
  let scheduleFromPublish: string | null = null;

  if (mode === "draft") {
    nextStatus = "draft";
  } else if (mode === "publish") {
    const pub = toIsoOrNull(draft.published_at);
    if (pub && new Date(pub).getTime() > Date.now()) {
      nextStatus = "scheduled";
      scheduleFromPublish = pub;
    } else {
      nextStatus = "published";
    }
  } else if (mode === "schedule") {
    nextStatus = "scheduled";
  } else {
    nextStatus = "archived";
  }

  if (nextStatus === "draft" || nextStatus === "archived") {
    publishedAt = null;
    scheduledAt = null;
  } else if (nextStatus === "published") {
    publishedAt = resolvePublishedAtOnPublish(draft.published_at, draft.published_at);
    scheduledAt = null;
  } else if (nextStatus === "scheduled") {
    publishedAt = null;
    scheduledAt = scheduleFromPublish ?? toIsoOrNull(draft.scheduled_at);
    if (!scheduledAt) {
      throw new Error("Isi tanggal dan jam terjadwal sebelum menyimpan terjadwal.");
    }
    if (new Date(scheduledAt).getTime() <= Date.now()) {
      throw new Error("Waktu terjadwal harus di masa depan.");
    }
  }

  if (nextStatus === "published" && !publishedAt) {
    throw new Error("Waktu terbit wajib diisi saat publish.");
  }

  const payload = {
    slug,
    title: draft.title.trim(),
    excerpt: draft.excerpt.trim(),
    status: nextStatus,
    featured: draft.featured,
    cover_image_path: draft.cover_image_path,
    cover_image_url: draft.cover_image_url,
    body_json: draft.body_json as unknown as PostRow["body_json"],
    body_html: bodyHtml,
    read_time_minutes: readTime,
    category_id: draft.category_id,
    published_at: publishedAt,
    scheduled_at: scheduledAt,
    updated_by: userId,
  };

  let id = draft.id;
  if (id) {
    const { error } = await supabase.from("posts").update(payload).eq("id", id);
    if (error) throw error;
  } else {
    const { data, error } = await supabase
      .from("posts")
      .insert({ ...payload, created_by: userId })
      .select("id")
      .single();
    if (error) throw error;
    id = (data as { id: string }).id;
  }

  await supabase.from("post_tags").delete().eq("post_id", id);
  if (draft.tag_ids.length) {
    const { error: tagError } = await supabase.from("post_tags").insert(
      draft.tag_ids.map((tag_id) => ({ post_id: id!, tag_id })),
    );
    if (tagError) throw tagError;
  }

  return {
    id: id!,
    slug,
    status: nextStatus,
    published_at: publishedAt,
    scheduled_at: scheduledAt,
  };
}

export async function deletePost(id: string): Promise<void> {
  const supabase = getSupabase();
  if (!supabase) throw new Error("Supabase is not configured");
  const { error } = await supabase.from("posts").delete().eq("id", id);
  if (error) throw error;
}

export async function checkIsCmsAdmin(userId: string): Promise<boolean> {
  const supabase = getSupabase();
  if (!supabase) return false;
  const { data, error } = await supabase
    .from("cms_admins")
    .select("user_id")
    .eq("user_id", userId)
    .maybeSingle();
  if (error) {
    console.warn("[cms] checkIsCmsAdmin", error.message);
    return false;
  }
  return Boolean(data);
}
