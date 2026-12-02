import { ContentPage } from "../../shared/ui/ContentPage";
import type { ClientsViewProps } from "./types";

export function ClientsMobile({ title, body }: ClientsViewProps) {
  return <ContentPage title={title} body={body} isMobile />;
}
