import { useContentPage } from "../../shared/lib/use-content-page";
import type { AboutViewProps } from "./types";

export function useAbout(): AboutViewProps & { isMobile: boolean } {
  return useContentPage("about");
}
