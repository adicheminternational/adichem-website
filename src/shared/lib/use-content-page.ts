import { useLocale, type Messages } from "./i18n";
import { useIsMobile } from "./media-query";

export type ContentPageKey = keyof Messages["pages"];

export function useContentPage(page: ContentPageKey) {
  const isMobile = useIsMobile();
  const { messages } = useLocale();
  const content = messages.pages[page];

  return {
    isMobile,
    title: content.title,
    body: content.body,
  };
}
