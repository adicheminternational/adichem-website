import { useContentPage } from "../../shared/lib/use-content-page";
import type { ContactViewProps } from "./types";

export function useContact(): ContactViewProps & { isMobile: boolean } {
  return useContentPage("contact");
}
