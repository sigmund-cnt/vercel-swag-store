import { getProductStock, type Product } from "@/lib/products";
import { StockIndicator } from "./StockIndicator";
import { ProductActions } from "./ProductActions";

type ProductStockProps = {
  id: string;
  product: Product;
};

export async function ProductStock({ id, product }: ProductStockProps) {
  const stockData = await getProductStock(id);
  const stock = stockData?.stock ?? 0;

  return (
    <>
      <StockIndicator stock={stock} />
      <ProductActions product={product} stock={stock} />
    </>
  );
}
