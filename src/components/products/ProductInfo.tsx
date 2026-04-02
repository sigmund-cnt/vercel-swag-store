import type { ReactNode } from "react";
import type { Product } from "@/lib/products";
import { formatPrice } from "@/lib/store";

type ProductInfoProps = {
  product: Product;
  children: ReactNode;
};

export function ProductInfo({ product, children }: ProductInfoProps) {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-semibold">{product.name}</h1>
      <span className="text-xl text-gray-700 dark:text-gray-300">
        {formatPrice(product.price)}
      </span>
      {children}
      <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
        {product.description}
      </p>
    </div>
  );
}
