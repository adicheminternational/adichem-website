import { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import { buildWaMeUrl, useDeferredHomeWhatsappSettings } from "../lib/cms";
import { useLocale } from "../lib/i18n";
import {
  startHeartbeat,
  stopHeartbeat,
  trackClick,
  trackPageView,
  trackWhatsAppClick,
} from "../lib/synckerja";
import type { ContactInfo, FooterColumn, HeaderCopy, NavItem } from "../types/site";
import { ROUTES } from "./routes";

const contact: ContactInfo = {
  company: "PT ABADI KIMIA RAYA",
  officeAddress: "Jl. Pluit Utara Raya No. 11, Pluit, Penjaringan, Jakarta Utara 14450.",
  warehouseAddress:
    "Jl. Cileungsi Jonggol KM 7, Kp. Tunggilis RT 02/07, Setusari, Bogor, Jawa Barat.",
  phone: "+62 21 66695230",
  email: "sales@adichem.id",
  whatsapp: "+628157188879",
  instagram: "@adichem.international",
};

export function useSiteChrome() {
  const location = useLocation();
  const { locale, messages, toggleLocale } = useLocale();
  const [cartCount] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const waSettings = useDeferredHomeWhatsappSettings();

  const waPhone = waSettings.data?.phone_digits?.trim() || null;
  const waActive = Boolean(!waSettings.loading && waSettings.data?.is_enabled && waPhone);
  const whatsappHref = waActive
    ? buildWaMeUrl(waPhone!, waSettings.data!.prefill_message || messages.home.quoteMessage)
    : null;

  const navItems: NavItem[] = useMemo(
    () => [
      { id: "home", path: ROUTES.home, label: messages.home.nav.home },
      { id: "about", path: ROUTES.about, label: messages.home.nav.about },
      { id: "products", path: ROUTES.products, label: messages.home.nav.shop },
      { id: "contact", path: ROUTES.contact, label: messages.home.nav.contact },
      { id: "news", path: ROUTES.news, label: messages.home.nav.news },
      { id: "clients", path: ROUTES.clients, label: messages.home.nav.clients },
      { id: "faq", path: ROUTES.faq, label: messages.home.nav.faq },
    ],
    [messages],
  );

  const header: HeaderCopy = {
    languageAria: messages.header.languageAria,
    searchPlaceholder: messages.header.searchPlaceholder,
    searchAria: messages.header.searchAria,
    login: messages.header.login,
    cartAria: messages.header.cartAria.replace("{count}", String(cartCount)),
    menu: messages.header.menu,
    close: messages.header.close,
    primaryNav: messages.header.primaryNav,
    brandHome: messages.common.brandHome,
  };

  const footerColumns: FooterColumn[] = useMemo(
    () => [
      {
        title: messages.home.footer.customerCare,
        links: [
          { id: "terms", label: messages.home.footer.terms, path: ROUTES.faq },
          { id: "privacy", label: messages.home.footer.privacy, path: ROUTES.faq },
          { id: "shipping", label: messages.home.footer.shipping, path: ROUTES.faq },
          { id: "returns", label: messages.home.footer.returns, path: ROUTES.faq },
        ],
      },
      {
        title: messages.home.footer.explore,
        links: [
          { id: "all", label: messages.home.footer.allAdditives, path: ROUTES.products },
          { id: "biodiesel", label: messages.home.footer.biodiesel, path: ROUTES.products },
          { id: "industrial", label: messages.home.footer.industrial, path: ROUTES.products },
          { id: "vehicle", label: messages.home.footer.vehicle, path: ROUTES.products },
        ],
      },
      {
        title: messages.home.footer.ourCompany,
        links: [
          { id: "about-adichem", label: messages.home.footer.about, path: ROUTES.about },
          { id: "contact-sales", label: messages.home.footer.contactSales, path: ROUTES.contact },
          { id: "company-news", label: messages.home.footer.news, path: ROUTES.news },
          { id: "faq-link", label: messages.home.footer.faq, path: ROUTES.faq },
        ],
      },
    ],
    [messages],
  );

  useEffect(() => {
    let cancelled = false;

    void (async () => {
      stopHeartbeat();
      const pageViewId = await trackPageView(window.location.href);
      if (!cancelled && pageViewId) {
        startHeartbeat();
      }
    })();

    setMenuOpen(false);

    return () => {
      cancelled = true;
      stopHeartbeat();
    };
  }, [location.pathname]);

  return {
    locale,
    header,
    announcement: messages.home.announcement,
    navItems,
    cartCount,
    menuOpen,
    contact,
    footerColumns,
    footerContactTitle: messages.home.footer.contactUs,
    footerRights: messages.home.footer.rights,
    officeLabel: messages.common.office,
    warehouseLabel: messages.common.warehouse,
    paymentsAria: messages.common.paymentsAria,
    whatsappChatLabel: messages.common.whatsappChat,
    whatsappHref,
    onToggleMenu: () => setMenuOpen((open) => !open),
    onToggleLocale: () => {
      toggleLocale();
      void trackClick("chrome_locale_toggle");
    },
    onSearchSubmit: (query: string) => {
      void trackClick("chrome_search");
      console.info("[chrome] search stub", query);
    },
    onWhatsAppClick: () => {
      if (!whatsappHref || !waPhone) return;
      void trackWhatsAppClick(whatsappHref, waPhone);
    },
  };
}
