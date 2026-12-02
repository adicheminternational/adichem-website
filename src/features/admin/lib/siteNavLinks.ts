import { newsDetailPath, ROUTES } from "../../../shared/navigation/routes";

export type InternalLinkTarget = {
  id: string;
  title: string;
  path: string;
  kind: string;
};

export const STATIC_INTERNAL_LINKS: InternalLinkTarget[] = [
  { id: "nav-home", title: "Beranda", path: ROUTES.home, kind: "Halaman" },
  { id: "nav-about", title: "Tentang", path: ROUTES.about, kind: "Halaman" },
  { id: "nav-products", title: "Produk", path: ROUTES.products, kind: "Halaman" },
  { id: "nav-contact", title: "Kontak", path: ROUTES.contact, kind: "Halaman" },
  { id: "nav-news", title: "Berita", path: ROUTES.news, kind: "Blog home" },
  { id: "nav-clients", title: "Klien", path: ROUTES.clients, kind: "Halaman" },
  { id: "nav-faq", title: "FAQ", path: ROUTES.faq, kind: "Halaman" },
];

export function mergePostTargets(
  posts: { id: string; title: string; slug: string }[],
): InternalLinkTarget[] {
  const fromDb = posts.map((p) => ({
    id: `post-${p.id}`,
    title: p.title,
    path: newsDetailPath(p.slug),
    kind: "Artikel",
  }));
  return [...STATIC_INTERNAL_LINKS, ...fromDb];
}
