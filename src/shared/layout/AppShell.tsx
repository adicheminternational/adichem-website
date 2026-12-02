import { Outlet } from "react-router-dom";
import { useSiteChrome } from "../navigation/useSiteChrome";
import { AnnouncementBar } from "./AnnouncementBar";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import { WhatsAppFab } from "./WhatsAppFab";

export function AppShell() {
  const chrome = useSiteChrome();

  return (
    <>
      <AnnouncementBar message={chrome.announcement} />
      <SiteHeader
        navItems={chrome.navItems}
        cartCount={chrome.cartCount}
        menuOpen={chrome.menuOpen}
        locale={chrome.locale}
        header={chrome.header}
        onToggleMenu={chrome.onToggleMenu}
        onToggleLocale={chrome.onToggleLocale}
        onSearchSubmit={chrome.onSearchSubmit}
      />
      <Outlet />
      <SiteFooter
        columns={chrome.footerColumns}
        contact={chrome.contact}
        contactTitle={chrome.footerContactTitle}
        officeLabel={chrome.officeLabel}
        warehouseLabel={chrome.warehouseLabel}
        paymentsAria={chrome.paymentsAria}
        rights={chrome.footerRights}
      />
      <WhatsAppFab
        href={chrome.whatsappHref}
        label={chrome.whatsappChatLabel}
        onClick={chrome.onWhatsAppClick}
      />
    </>
  );
}
