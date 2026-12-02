import { AdminForbiddenDesktop } from "./AdminForbiddenDesktop";
import type { AdminForbiddenViewProps } from "./types";

export function AdminForbiddenMobile(props: AdminForbiddenViewProps) {
  return <AdminForbiddenDesktop {...props} />;
}
