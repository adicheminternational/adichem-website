import { AdminPostsDesktop } from "./AdminPostsDesktop";
import type { AdminPostsViewProps } from "./types";

export function AdminPostsMobile(props: AdminPostsViewProps) {
  return <AdminPostsDesktop {...props} />;
}