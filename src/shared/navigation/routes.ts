export const ROUTES = {
  home: "/",
  about: "/about",
  products: "/products",
  contact: "/contact",
  news: "/news",
  newsDetail: "/news/:slug",
  clients: "/clients",
  faq: "/faq",
  admin: "/admin",
} as const;

export function newsDetailPath(slug: string): string {
  return `/news/${encodeURIComponent(slug)}`;
}

export type AppRouteId =
  | "home"
  | "about"
  | "products"
  | "contact"
  | "news"
  | "clients"
  | "faq";

export const PRIMARY_NAV: { id: AppRouteId; path: string }[] = [
  { id: "home", path: ROUTES.home },
  { id: "about", path: ROUTES.about },
  { id: "products", path: ROUTES.products },
  { id: "contact", path: ROUTES.contact },
  { id: "news", path: ROUTES.news },
  { id: "clients", path: ROUTES.clients },
  { id: "faq", path: ROUTES.faq },
];
