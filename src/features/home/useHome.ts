import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchFeaturedPosts } from "../../shared/lib/cms";
import { useLocale } from "../../shared/lib/i18n";
import { useIsMobile } from "../../shared/lib/media-query";
import { newsDetailPath, ROUTES } from "../../shared/navigation/routes";
import {
  buildWhatsAppUrl,
  trackClick,
  trackWhatsAppClick,
} from "../../shared/lib/synckerja";
import { buildHomeContent, whatsappPhone } from "./data";
import type { InsightItem, HomeViewProps } from "./types";

const insightTones: InsightItem["tone"][] = ["forest", "slate", "gold"];

export function useHome(): HomeViewProps & { isMobile: boolean } {
  const isMobile = useIsMobile();
  const navigate = useNavigate();
  const { locale, messages } = useLocale();
  const content = useMemo(() => buildHomeContent(messages), [messages]);
  const [activeGalleryId, setActiveGalleryId] = useState("g1");
  const [insights, setInsights] = useState<InsightItem[]>(content.insights);

  const whatsappHref = buildWhatsAppUrl(whatsappPhone, content.quoteMessage);

  useEffect(() => {
    setActiveGalleryId((current) =>
      content.gallery.some((item) => item.id === current) ? current : (content.gallery[0]?.id ?? "g1"),
    );
  }, [content.gallery]);

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      const posts = await fetchFeaturedPosts(locale, 3);
      if (cancelled) return;
      if (!posts.length) {
        setInsights(content.insights);
        return;
      }
      setInsights(
        posts.map((post, index) => ({
          id: post.id,
          slug: post.slug,
          title: post.title,
          excerpt: post.excerpt,
          author: content.insights[0]?.author ?? messages.home.insights.author,
          dateLabel: post.publishedAt
            ? new Date(post.publishedAt).toLocaleDateString(
                locale === "en" ? "en-GB" : "id-ID",
                { year: "numeric", month: "short", day: "numeric" },
              )
            : "",
          imageSrc: post.coverUrl || content.insights[index]?.imageSrc || "/blog/01-harga-aditif-diesel.svg",
          tone: insightTones[index % insightTones.length]!,
        })),
      );
    })();
    return () => {
      cancelled = true;
    };
  }, [locale, content.insights, messages.home.insights.author]);

  const onWhatsAppClick = () => {
    void trackWhatsAppClick(whatsappHref, whatsappPhone);
  };

  const onQuoteClick = () => {
    void trackClick("home_b2b_quote");
    onWhatsAppClick();
    window.open(whatsappHref, "_blank", "noopener,noreferrer");
  };

  return {
    isMobile,
    hero: content.hero,
    trustItems: content.trustItems,
    trustWaCta: content.trustWaCta,
    categories: content.categories,
    categoriesSection: content.categoriesSection,
    labels: content.labels,
    aditrax: content.aditrax,
    clients: content.clients,
    clientsTitle: content.clientsTitle,
    gallery: content.gallery,
    galleryAria: content.galleryAria,
    activeGalleryId,
    onSelectGallery: (id) => {
      setActiveGalleryId(id);
      void trackClick("home_gallery_thumb");
    },
    mission: content.mission,
    featuredProducts: content.featuredProducts,
    featuredSection: content.featuredSection,
    insights,
    insightsSection: content.insightsSection,
    membership: content.membership,
    whatsappHref,
    onQuoteClick,
    onWhatsAppClick,
    onAddToCart: (productId) => {
      void trackClick(`home_add_to_cart_${productId}`);
    },
    onDiscoverMore: () => {
      void trackClick("home_discover_more");
      void navigate(ROUTES.products);
    },
    onMembershipClick: () => {
      void trackClick("home_membership_signup");
      void navigate(ROUTES.contact);
    },
    onInsightClick: (insightId) => {
      void trackClick(`home_insight_${insightId}`);
      const match = insights.find((item) => item.id === insightId);
      if (match?.slug) {
        void navigate(newsDetailPath(match.slug));
        return;
      }
      void navigate(ROUTES.news);
    },
    onAditraxStoreClick: () => {
      void trackClick("home_aditrax_google_play");
    },
    onCategoryClick: (categoryId) => {
      void trackClick(`home_category_${categoryId}`);
      void navigate(ROUTES.products);
    },
  };
}
