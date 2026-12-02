import { useMemo, useState } from "react";
import { useLocale } from "../../shared/lib/i18n";
import { useIsMobile } from "../../shared/lib/media-query";
import {
  buildWhatsAppUrl,
  trackClick,
  trackWhatsAppClick,
} from "../../shared/lib/synckerja";
import type { FaqViewProps } from "./types";

const WHATSAPP_PHONE = import.meta.env.VITE_WHATSAPP_PHONE?.trim() || "628157188879";
const ALL_CATEGORY = "all";

export function useFaq(): FaqViewProps & { isMobile: boolean } {
  const isMobile = useIsMobile();
  const { messages } = useLocale();
  const faq = messages.pages.faq;
  const [activeCategoryId, setActiveCategoryId] = useState(ALL_CATEGORY);
  const [openItemId, setOpenItemId] = useState<string | null>(null);

  const whatsappHref = buildWhatsAppUrl(
    WHATSAPP_PHONE,
    messages.home.quoteMessage,
  );

  const visibleItems = useMemo(() => {
    if (activeCategoryId === ALL_CATEGORY) {
      return faq.categories.flatMap((category) => category.items);
    }
    return faq.categories.find((category) => category.id === activeCategoryId)?.items ?? [];
  }, [activeCategoryId, faq.categories]);

  return {
    isMobile,
    title: faq.title,
    body: faq.body,
    allLabel: faq.allLabel,
    openLabel: faq.openLabel,
    closeLabel: faq.closeLabel,
    contactTitle: faq.contactTitle,
    contactBody: faq.contactBody,
    contactCta: faq.contactCta,
    categories: faq.categories,
    activeCategoryId,
    openItemId,
    visibleItems,
    whatsappHref,
    onSelectCategory: (categoryId) => {
      setActiveCategoryId(categoryId);
      setOpenItemId(null);
      void trackClick(`faq_category_${categoryId}`);
    },
    onToggleItem: (itemId) => {
      setOpenItemId((current) => {
        const next = current === itemId ? null : itemId;
        if (next) {
          void trackClick(`faq_open_${itemId}`);
        }
        return next;
      });
    },
    onContactClick: () => {
      void trackWhatsAppClick(whatsappHref, WHATSAPP_PHONE);
      window.open(whatsappHref, "_blank", "noopener,noreferrer");
    },
  };
}
