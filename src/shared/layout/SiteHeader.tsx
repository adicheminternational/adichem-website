import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import type { Locale } from "../lib/i18n";
import { ROUTES } from "../navigation/routes";
import type { HeaderCopy, NavItem } from "../types/site";
import "./SiteHeader.css";

type SiteHeaderProps = {
  navItems: NavItem[];
  cartCount: number;
  menuOpen: boolean;
  locale: Locale;
  header: HeaderCopy;
  onToggleMenu: () => void;
  onToggleLocale: () => void;
  onSearchSubmit: (query: string) => void;
};

export function SiteHeader({
  navItems,
  cartCount,
  menuOpen,
  locale,
  header,
  onToggleMenu,
  onToggleLocale,
  onSearchSubmit,
}: SiteHeaderProps) {
  const [compact, setCompact] = useState(false);
  const nextLocaleLabel = locale === "id" ? "EN" : "ID";

  useEffect(() => {
    const media = window.matchMedia("(max-width: 1023px)");
    const sync = () => setCompact(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!compact && menuOpen) onToggleMenu();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- close only when leaving compact
  }, [compact]);

  return (
    <header className="site-header">
      <div className="site-header__bar">
        <Link to={ROUTES.home} className="site-header__brand" aria-label={header.brandHome}>
          <img
            src="/adichem-logo.avif"
            alt="Adichem International"
            className="site-header__logo"
            width={160}
            height={40}
          />
        </Link>

        {!compact ? (
          <nav className="site-header__nav" aria-label={header.primaryNav}>
            <ul>
              {navItems.map((item) => (
                <li key={item.id}>
                  <NavLink to={item.path} end={item.path === ROUTES.home}>
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}

        <div className="site-header__actions">
          <button
            type="button"
            className="site-header__lang"
            aria-label={header.languageAria}
            onClick={onToggleLocale}
          >
            {nextLocaleLabel}
          </button>

          {!compact ? (
            <>
              <form
                className="site-header__search"
                onSubmit={(event) => {
                  event.preventDefault();
                  const data = new FormData(event.currentTarget);
                  onSearchSubmit(String(data.get("q") ?? ""));
                }}
              >
                <input
                  name="q"
                  type="search"
                  placeholder={header.searchPlaceholder}
                  aria-label={header.searchAria}
                />
              </form>
              <Link to={ROUTES.contact} className="site-header__login">
                {header.login}
              </Link>
            </>
          ) : null}

          <Link to={ROUTES.products} className="site-header__cart" aria-label={header.cartAria}>
            <span aria-hidden="true">Bag</span>
            <em>{cartCount}</em>
          </Link>

          {compact ? (
            <button
              type="button"
              className="site-header__menu-toggle"
              aria-expanded={menuOpen}
              aria-controls="primary-nav"
              onClick={onToggleMenu}
            >
              {menuOpen ? header.close : header.menu}
            </button>
          ) : null}
        </div>
      </div>

      {compact ? (
        <nav
          id="primary-nav"
          className={`site-header__nav site-header__nav--panel ${menuOpen ? "is-open" : ""}`}
          aria-label={header.primaryNav}
        >
          <ul>
            {navItems.map((item) => (
              <li key={item.id}>
                <NavLink to={item.path} end={item.path === ROUTES.home} onClick={onToggleMenu}>
                  {item.label}
                </NavLink>
              </li>
            ))}
            <li>
              <Link to={ROUTES.contact} onClick={onToggleMenu}>
                {header.login}
              </Link>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
