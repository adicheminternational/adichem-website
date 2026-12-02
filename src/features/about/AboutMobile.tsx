import { ContentPage } from "../../shared/ui/ContentPage";
import type { AboutViewProps } from "./types";

export function AboutMobile({ title, body }: AboutViewProps) {
  return <ContentPage title={title} body={body} isMobile />;
}
