import type { AdminWhatsappSettingsViewProps } from "./types";
import { AdminWhatsappSettingsDesktop } from "./AdminWhatsappSettingsDesktop";

/** Layout sama; spacing diatur CSS admin yang responsif. */
export function AdminWhatsappSettingsMobile(props: AdminWhatsappSettingsViewProps) {
  return <AdminWhatsappSettingsDesktop {...props} />;
}
