import { ContentPage } from "../../shared/ui/ContentPage";
import type { ContactViewProps } from "./types";

export function ContactDesktop({ title, body }: ContactViewProps) {
  return <ContentPage title={title} body={body} />;
}
