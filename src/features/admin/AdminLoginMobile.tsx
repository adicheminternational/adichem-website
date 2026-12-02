import { AdminLoginDesktop } from "./AdminLoginDesktop";
import type { AdminLoginViewProps } from "./types";

export function AdminLoginMobile(props: AdminLoginViewProps) {
  return <AdminLoginDesktop {...props} />;
}
