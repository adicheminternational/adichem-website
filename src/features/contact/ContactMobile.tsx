import { ContentPage } from "../../shared/ui/ContentPage";
import type { ContactViewProps } from "./types";

export function ContactMobile({ title, body }: ContactViewProps) {
  return <ContentPage title={title} body={body} isMobile />;
}
