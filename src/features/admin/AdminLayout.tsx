import { Navigate, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useIsMobile } from "../../shared/lib/media-query";
import { AdminForbiddenDesktop } from "./AdminForbiddenDesktop";
import { AdminForbiddenMobile } from "./AdminForbiddenMobile";
import { AdminSidebar } from "./AdminSidebar";
import { useAdminAuth } from "./useAdminAuth";
import { useAdminCopy } from "./useAdminCopy";
import "./Admin.css";

export function AdminLayout() {
  const auth = useAdminAuth();
  const copy = useAdminCopy();
  const isMobile = useIsMobile();
  const location = useLocation();
  const navigate = useNavigate();

  if (auth.loading) {
    return (
      <div className="admin-page admin-page--center">
        <p className="admin-muted">{copy.list.loading}</p>
      </div>
    );
  }

  if (!auth.session) {
    return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />;
  }

  if (!auth.isAdmin) {
    const props = {
      title: copy.forbidden.title,
      body: copy.forbidden.body,
      backLogin: copy.forbidden.backLogin,
      onBack: () => {
        void auth.signOut().then(() => {
          window.location.assign("/admin/login");
        });
      },
    };
    return isMobile ? <AdminForbiddenMobile {...props} /> : <AdminForbiddenDesktop {...props} />;
  }

  return (
    <div className="admin-frame">
      <AdminSidebar
        chrome={copy.chrome}
        localeLabel={copy.localeLabel}
        onToggleLocale={copy.toggleLocale}
        onLogout={() => {
          void auth.signOut().then(() => navigate("/admin/login", { replace: true }));
        }}
      />
      <div className="admin-main">
        <Outlet />
      </div>
    </div>
  );
}
