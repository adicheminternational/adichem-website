import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchPublishedPosts, type LocalizedPost } from "../../shared/lib/cms";
import { useLocale } from "../../shared/lib/i18n";
import { useIsMobile } from "../../shared/lib/media-query";
import { newsDetailPath } from "../../shared/navigation/routes";
import { trackClick } from "../../shared/lib/synckerja";
import type { NewsCard, NewsListViewProps } from "./types";

function toCard(post: LocalizedPost, locale: string): NewsCard {
  const dateLabel = post.publishedAt
    ? new Date(post.publishedAt).toLocaleDateString(locale === "en" ? "en-GB" : "id-ID", {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : "";
  return {
    id: post.id,
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    coverUrl: post.coverUrl,
    dateLabel,
    categoryName: post.category?.name ?? null,
    readTimeMinutes: post.readTimeMinutes,
  };
}

export function useNewsList(): NewsListViewProps & { isMobile: boolean } {
  const isMobile = useIsMobile();
  const navigate = useNavigate();
  const { locale, messages } = useLocale();
  const n = messages.pages.news;
  const [posts, setPosts] = useState<NewsCard[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      setIsLoading(true);
      const rows = await fetchPublishedPosts(locale);
      if (!cancelled) {
        setPosts(rows.map((row) => toCard(row, locale)));
        setIsLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [locale]);

  return {
    isMobile,
    title: n.title,
    subtitle: n.body,
    empty: n.empty,
    loading: n.loading,
    readMore: n.readMore,
    posts,
    isLoading,
    onOpenPost: (slug) => {
      void trackClick(`news_open_${slug}`);
      void navigate(newsDetailPath(slug));
    },
  };
}
