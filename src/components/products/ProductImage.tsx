import Image from "next/image";
import type { Product } from "@/lib/products";

type ProductImageProps = {
  product: Product;
};

export function ProductImage({ product }: ProductImageProps) {
  return (
    <div className="relative aspect-square overflow-hidden rounded-lg bg-gray-100 dark:bg-gray-800">
      <Image
        src={product.images[0]}
        alt={product.name}
        fill
        loading="eager"
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover"
      />
    </div>
  );
}
