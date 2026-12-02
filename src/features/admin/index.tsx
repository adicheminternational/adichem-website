import { Navigate, Route, Routes } from "react-router-dom";
import { AdminLayout } from "./AdminLayout";
import { AdminLoginDesktop } from "./AdminLoginDesktop";
import { AdminLoginMobile } from "./AdminLoginMobile";
import { AdminPostEditorDesktop } from "./AdminPostEditorDesktop";
import { AdminPostEditorMobile } from "./AdminPostEditorMobile";
import { AdminPostsDesktop } from "./AdminPostsDesktop";
import { AdminPostsMobile } from "./AdminPostsMobile";
import { AdminWhatsappSettingsDesktop } from "./AdminWhatsappSettingsDesktop";
import { AdminWhatsappSettingsMobile } from "./AdminWhatsappSettingsMobile";
import { useAdminAuth } from "./useAdminAuth";
import { useAdminEditor } from "./useAdminEditor";
import { useAdminLogin } from "./useAdminLogin";
import { useAdminPosts } from "./useAdminPosts";
import { useAdminWhatsappSettings } from "./useAdminWhatsappSettings";

function AdminLoginPage() {
  const auth = useAdminAuth();
  const page = useAdminLogin();
  const { isMobile, ...props } = page;

  if (!auth.loading && auth.session && auth.isAdmin) {
    return <Navigate to="/admin/posts" replace />;
  }

  return isMobile ? <AdminLoginMobile {...props} /> : <AdminLoginDesktop {...props} />;
}

function AdminPostsPage() {
  const page = useAdminPosts();
  const { isMobile, ...props } = page;
  return isMobile ? <AdminPostsMobile {...props} /> : <AdminPostsDesktop {...props} />;
}

function AdminEditorPage() {
  const page = useAdminEditor();
  const { isMobile, ...props } = page;
  return isMobile ? <AdminPostEditorMobile {...props} /> : <AdminPostEditorDesktop {...props} />;
}

function AdminWhatsappPage() {
  const page = useAdminWhatsappSettings();
  const { isMobile, ...props } = page;
  return isMobile ? (
    <AdminWhatsappSettingsMobile {...props} />
  ) : (
    <AdminWhatsappSettingsDesktop {...props} />
  );
}

export function AdminRoutes() {
  return (
    <Routes>
      <Route path="login" element={<AdminLoginPage />} />
      <Route element={<AdminLayout />}>
        <Route index element={<Navigate to="posts" replace />} />
        <Route path="posts" element={<AdminPostsPage />} />
        <Route path="posts/new" element={<AdminEditorPage />} />
        <Route path="posts/:id" element={<AdminEditorPage />} />
        <Route path="whatsapp" element={<AdminWhatsappPage />} />
      </Route>
      <Route path="*" element={<Navigate to="posts" replace />} />
    </Routes>
  );
}

export default AdminRoutes;
