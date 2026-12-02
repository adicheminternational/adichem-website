import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { deletePost, fetchAdminPosts } from "../../shared/lib/cms";
import { useIsMobile } from "../../shared/lib/media-query";
import type { PostRow } from "../../shared/lib/supabase";
import type { AdminPostsViewProps, AdminStatusFilter } from "./types";
import { useAdminCopy } from "./useAdminCopy";

export function useAdminPosts(): AdminPostsViewProps & { isMobile: boolean } {
  const isMobile = useIsMobile();
  const navigate = useNavigate();
  const copy = useAdminCopy();
  const [posts, setPosts] = useState<PostRow[]>([]);
  const [loadingPosts, setLoadingPosts] = useState(true);
  const [statusFilter, setStatusFilter] = useState<AdminStatusFilter>("all");

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      setLoadingPosts(true);
      const rows = await fetchAdminPosts();
      if (!cancelled) {
        setPosts(rows);
        setLoadingPosts(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const filtered = useMemo(() => {
    if (statusFilter === "all") return posts;
    return posts.filter((post) => post.status === statusFilter);
  }, [posts, statusFilter]);

  return {
    isMobile,
    title: copy.list.title,
    empty: copy.list.empty,
    loading: copy.list.loading,
    createLabel: copy.chrome.newPost,
    filterLabel: copy.list.filterLabel,
    columns: copy.list.columns,
    statusLabels: copy.statusLabels,
    statusFilter,
    statusFilters: [
      { id: "all", label: copy.list.filterAll },
      { id: "draft", label: copy.editor.statusDraft },
      { id: "published", label: copy.editor.statusPublished },
      { id: "scheduled", label: copy.editor.statusScheduled },
      { id: "archived", label: copy.editor.statusArchived },
    ],
    editLabel: copy.list.edit,
    deleteLabel: copy.list.delete,
    posts: filtered,
    loadingPosts,
    onStatusFilterChange: setStatusFilter,
    onCreate: () => void navigate("/admin/posts/new"),
    onEdit: (id) => void navigate(`/admin/posts/${id}`),
    onDelete: (id) => {
      if (!window.confirm(copy.list.confirmDelete)) return;
      void deletePost(id).then(() => setPosts((prev) => prev.filter((p) => p.id !== id)));
    },
  };
}
