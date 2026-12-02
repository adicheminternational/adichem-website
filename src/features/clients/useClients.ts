import { useContentPage } from "../../shared/lib/use-content-page";
import type { ClientsViewProps } from "./types";

export function useClients(): ClientsViewProps & { isMobile: boolean } {
  return useContentPage("clients");
}
