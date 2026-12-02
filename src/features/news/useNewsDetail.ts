import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { fetchPublishedPostBySlug, type LocalizedPost } from "../../shared/lib/cms";
import { useLocale } from "../../shared/lib/i18n";
import { useIsMobile } from "../../shared/lib/media-query";
import { ROUTES } from "../../shared/navigation/routes";
import type { NewsDetailViewProps } from "./types";

export function useNewsDetail(): NewsDetailViewProps & { isMobile: boolean } {
  const isMobile = useIsMobile();
  const { slug = "" } = useParams();
  const navigate = useNavigate();
  const { locale, messages } = useLocale();
  const n = messages.pages.news;
  const [post, setPost] = useState<LocalizedPost | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      setIsLoading(true);
      const row = slug ? await fetchPublishedPostBySlug(slug, locale) : null;
      if (!cancelled) {
        setPost(row);
        setIsLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [slug, locale]);

  const dateLabel = post?.publishedAt
    ? new Date(post.publishedAt).toLocaleDateString(locale === "en" ? "en-GB" : "id-ID", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "";

  return {
    isMobile,
    loading: n.loading,
    notFoundTitle: n.notFoundTitle,
    notFoundBody: n.notFoundBody,
    backToList: n.backToList,
    isLoading,
    notFound: !isLoading && !post,
    title: post?.title ?? "",
    excerpt: post?.excerpt ?? "",
    dateLabel,
    categoryName: post?.category?.name ?? null,
    readTimeLabel: n.readTime.replace("{n}", String(post?.readTimeMinutes ?? 1)),
    coverUrl: post?.coverUrl ?? null,
    bodyHtml: post?.bodyHtml ?? "",
    onBack: () => void navigate(ROUTES.news),
  };
}
