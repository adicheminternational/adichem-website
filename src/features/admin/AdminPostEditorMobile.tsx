import { AdminPostEditorDesktop } from "./AdminPostEditorDesktop";
import type { AdminEditorViewProps } from "./types";

export function AdminPostEditorMobile(props: AdminEditorViewProps) {
  return <AdminPostEditorDesktop {...props} />;
}
