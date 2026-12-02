import { Navigate, Route, Routes } from "react-router-dom";
import { AboutPage } from "../features/about";
import { AdminRoutes } from "../features/admin";
import { ClientsPage } from "../features/clients";
import { ContactPage } from "../features/contact";
import { FaqPage } from "../features/faq";
import { HomePage } from "../features/home";
import { NewsDetailPage, NewsPage } from "../features/news";
import { ProductsPage } from "../features/products";
import { AppShell } from "../shared/layout/AppShell";
import { ROUTES } from "../shared/navigation/routes";

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/admin/*" element={<AdminRoutes />} />
      <Route element={<AppShell />}>
        <Route path={ROUTES.home} element={<HomePage />} />
        <Route path={ROUTES.about} element={<AboutPage />} />
        <Route path={ROUTES.products} element={<ProductsPage />} />
        <Route path={ROUTES.contact} element={<ContactPage />} />
        <Route path={ROUTES.news} element={<NewsPage />} />
        <Route path={ROUTES.newsDetail} element={<NewsDetailPage />} />
        <Route path={ROUTES.clients} element={<ClientsPage />} />
        <Route path={ROUTES.faq} element={<FaqPage />} />
        <Route path="*" element={<Navigate to={ROUTES.home} replace />} />
      </Route>
    </Routes>
  );
}
