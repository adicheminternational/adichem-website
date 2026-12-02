import { ContentPage } from "../../shared/ui/ContentPage";
import type { ProductsViewProps } from "./types";

export function ProductsDesktop({ title, body }: ProductsViewProps) {
  return <ContentPage title={title} body={body} />;
}
