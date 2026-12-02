import { useLocale } from "../../shared/lib/i18n";

export function useAdminCopy() {
  const { messages, locale, toggleLocale } = useLocale();
  const a = messages.admin;
  return {
    locale,
    localeLabel: locale === "id" ? "EN" : "ID",
    toggleLocale,
    chrome: {
      brand: a.brand,
      posts: a.posts,
      newPost: a.newPost,
      whatsapp: a.whatsapp,
      logout: a.logout,
      backToSite: a.backToSite,
      languageAria: a.languageAria,
    },
    login: a.login,
    forbidden: a.forbidden,
    list: a.list,
    editor: a.editor,
    floatingWhatsapp: a.floatingWhatsapp,
    statusLabels: {
      draft: a.editor.statusDraft,
      published: a.editor.statusPublished,
      scheduled: a.editor.statusScheduled,
      archived: a.editor.statusArchived,
    },
  };
}
