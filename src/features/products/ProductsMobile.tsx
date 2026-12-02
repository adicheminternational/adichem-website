import { ContentPage } from "../../shared/ui/ContentPage";
import type { ProductsViewProps } from "./types";

export function ProductsMobile({ title, body }: ProductsViewProps) {
  return <ContentPage title={title} body={body} isMobile />;
}
