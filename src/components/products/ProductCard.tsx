import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/products";
import { formatPrice } from "@/lib/store";

type ProductCardProps = {
  product: Product;
  eager?: boolean;
};

export function ProductCard({ product, eager }: ProductCardProps) {
  return (
    <Link href={`/products/${product.slug}`} className="group flex flex-col">
      <div className="relative aspect-square overflow-hidden rounded-lg bg-gray-100 dark:bg-gray-800">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          loading={eager ? "eager" : "lazy"}
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="mt-3 flex items-start justify-between gap-2">
        <span className="text-sm font-medium leading-tight">
          {product.name}
        </span>
        <span className="text-sm text-gray-500 dark:text-gray-400 shrink-0">
          {formatPrice(product.price)}
        </span>
      </div>
    </Link>
  );
}
