import { ProductsDesktop } from "./ProductsDesktop";
import { ProductsMobile } from "./ProductsMobile";
import { useProducts } from "./useProducts";

export function ProductsPage() {
  const page = useProducts();
  const { isMobile, ...props } = page;
  return isMobile ? <ProductsMobile {...props} /> : <ProductsDesktop {...props} />;
}

export default ProductsPage;
