import { useContentPage } from "../../shared/lib/use-content-page";
import type { ProductsViewProps } from "./types";

export function useProducts(): ProductsViewProps & { isMobile: boolean } {
  return useContentPage("products");
}
