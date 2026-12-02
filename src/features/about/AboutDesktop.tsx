import { ContentPage } from "../../shared/ui/ContentPage";
import type { AboutViewProps } from "./types";

export function AboutDesktop({ title, body }: AboutViewProps) {
  return <ContentPage title={title} body={body} />;
}
