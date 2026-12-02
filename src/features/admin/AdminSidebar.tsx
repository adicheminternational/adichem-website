import { NavLink } from "react-router-dom";
import { Link } from "react-router-dom";
import { ROUTES } from "../../shared/navigation/routes";
import type { AdminChromeCopy } from "./types";

type Props = {
  chrome: AdminChromeCopy;
  localeLabel: string;
  onToggleLocale: () => void;
  onLogout: () => void;
};

export function AdminSidebar({ chrome, localeLabel, onToggleLocale, onLogout }: Props) {
  return (
    <aside className="admin-sidebar">
      <div className="admin-sidebar__brand">
        <span className="admin-sidebar__eyebrow">CMS</span>
        <strong>{chrome.brand}</strong>
      </div>
      <nav className="admin-sidebar__nav" aria-label="Admin">
        <NavLink
          to="/admin/posts"
          className={({ isActive }) =>
            isActive ? "admin-sidebar__link is-active" : "admin-sidebar__link"
          }
        >
          {chrome.posts}
        </NavLink>
        <NavLink to="/admin/posts/new" className="admin-sidebar__link admin-sidebar__link--cta">
          {chrome.newPost}
        </NavLink>
        <NavLink
          to="/admin/whatsapp"
          className={({ isActive }) =>
            isActive ? "admin-sidebar__link is-active" : "admin-sidebar__link"
          }
        >
          {chrome.whatsapp}
        </NavLink>
      </nav>
      <div className="admin-sidebar__footer">
        <button type="button" onClick={onToggleLocale} aria-label={chrome.languageAria}>
          {localeLabel}
        </button>
        <Link to={ROUTES.home}>{chrome.backToSite}</Link>
        <button type="button" onClick={onLogout}>
          {chrome.logout}
        </button>
      </div>
    </aside>
  );
}
