import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  blankDraft,
  ensureDefaultCategory,
  fetchAdminPost,
  fetchAdminPosts,
  fetchCategories,
  fetchTags,
  resolveCoverUrl,
  savePost,
  deletePost,
  uploadBlogImage,
  slugify,
  type PostEditorDraft,
  type SavePostMode,
} from "../../shared/lib/cms";
import { useIsMobile } from "../../shared/lib/media-query";
import { newsDetailPath } from "../../shared/navigation/routes";
import type { CategoryRow, TagRow } from "../../shared/lib/supabase";
import { mergePostTargets, type InternalLinkTarget } from "./lib/siteNavLinks";
import type { AdminEditorViewProps } from "./types";
import { useAdminAuth } from "./useAdminAuth";
import { useAdminCopy } from "./useAdminCopy";

function toDatetimeLocal(value: string | null): string {
  if (!value) return "";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "";
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export function useAdminEditor(): AdminEditorViewProps & { isMobile: boolean } {
  const isMobile = useIsMobile();
  const { id } = useParams();
  const isNew = !id || id === "new";
  const navigate = useNavigate();
  const auth = useAdminAuth();
  const copy = useAdminCopy();
  const [draft, setDraft] = useState<PostEditorDraft>(blankDraft());
  const [categories, setCategories] = useState<CategoryRow[]>([]);
  const [tags, setTags] = useState<TagRow[]>([]);
  const [internalLinkTargets, setInternalLinkTargets] = useState<InternalLinkTarget[]>(
    mergePostTargets([]),
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [slugTouched, setSlugTouched] = useState(false);
  const [publishedAtLocal, setPublishedAtLocal] = useState("");
  const [scheduledAtLocal, setScheduledAtLocal] = useState("");

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      const categoryId = await ensureDefaultCategory();
      const [cats, tagRows, adminPosts, existing] = await Promise.all([
        fetchCategories(),
        fetchTags(),
        fetchAdminPosts(),
        isNew ? Promise.resolve(null) : fetchAdminPost(id!),
      ]);
      if (cancelled) return;
      setCategories(cats);
      setTags(tagRows);
      setInternalLinkTargets(
        mergePostTargets(adminPosts.map((p) => ({ id: p.id, title: p.title, slug: p.slug }))),
      );
      if (existing) {
        setDraft(existing);
        setSlugTouched(Boolean(existing.slug.trim()));
        setPublishedAtLocal(toDatetimeLocal(existing.published_at));
        setScheduledAtLocal(toDatetimeLocal(existing.scheduled_at));
      } else {
        setDraft(blankDraft(categoryId));
        setSlugTouched(false);
        setPublishedAtLocal("");
        setScheduledAtLocal("");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [id, isNew]);

  const coverPreview = useMemo(
    () => resolveCoverUrl(draft.cover_image_path, draft.cover_image_url),
    [draft.cover_image_path, draft.cover_image_url],
  );

  const viewOnSiteHref = useMemo(() => {
    if (!draft.slug.trim()) return null;
    if (draft.status === "published") {
      if (draft.published_at && new Date(draft.published_at).getTime() > Date.now()) return null;
      return newsDetailPath(draft.slug.trim());
    }
    if (
      draft.status === "scheduled" &&
      draft.scheduled_at &&
      new Date(draft.scheduled_at).getTime() <= Date.now()
    ) {
      return newsDetailPath(draft.slug.trim());
    }
    return null;
  }, [draft.status, draft.slug, draft.published_at, draft.scheduled_at]);

  const runSave = (mode: SavePostMode) => {
    if (!auth.user) return;
    void (async () => {
      setSaving(true);
      setError(null);
      try {
        const saved = await savePost(
          {
            ...draft,
            published_at: publishedAtLocal || null,
            scheduled_at: scheduledAtLocal || null,
          },
          auth.user!.id,
          mode,
        );
        setDraft((prev) => ({
          ...prev,
          id: saved.id,
          slug: saved.slug,
          status: saved.status,
          published_at: saved.published_at,
          scheduled_at: saved.scheduled_at,
        }));
        setPublishedAtLocal(toDatetimeLocal(saved.published_at));
        setScheduledAtLocal(toDatetimeLocal(saved.scheduled_at));
        setSlugTouched(true);
        void navigate(`/admin/posts/${saved.id}`, { replace: true });
      } catch (err) {
        setError(err instanceof Error ? err.message : "Save failed");
      } finally {
        setSaving(false);
      }
    })();
  };

  return {
    isMobile,
    copy: copy.editor,
    isNew,
    draft,
    categories,
    tags,
    internalLinkTargets,
    saving,
    error,
    userId: auth.user?.id ?? null,
    coverPreview,
    viewOnSiteHref,
    publishedAtLocal,
    scheduledAtLocal,
    onChange: (patch) => setDraft((prev) => ({ ...prev, ...patch })),
    onTitleChange: (value) => {
      setDraft((prev) => {
        if (slugTouched) return { ...prev, title: value };
        const nextSlug = value.trim() ? slugify(value) : "";
        return { ...prev, title: value, slug: nextSlug };
      });
    },
    onSlugChange: (value) => {
      setSlugTouched(true);
      setDraft((prev) => ({ ...prev, slug: value }));
    },
    onPublishedAtLocalChange: setPublishedAtLocal,
    onScheduledAtLocalChange: setScheduledAtLocal,
    onSaveDraft: () => runSave("draft"),
    onPublish: () => runSave("publish"),
    onSchedule: () => runSave("schedule"),
    onArchive: () => runSave("archive"),
    onBack: () => void navigate("/admin/posts"),
    onDelete: () => {
      if (!draft.id) return;
      if (!window.confirm(copy.list.confirmDelete)) return;
      void deletePost(draft.id).then(() => navigate("/admin/posts", { replace: true }));
    },
    onUploadCover: (file) => {
      if (!auth.user) return;
      void uploadBlogImage(file, auth.user.id)
        .then((path) => {
          setDraft((prev) => ({
            ...prev,
            cover_image_path: path,
            cover_image_url: resolveCoverUrl(path),
          }));
        })
        .catch((err) => {
          setError(err instanceof Error ? err.message : "Upload failed");
        });
    },
    onClearCover: () => {
      setDraft((prev) => ({
        ...prev,
        cover_image_path: null,
        cover_image_url: null,
      }));
    },
  };
}
