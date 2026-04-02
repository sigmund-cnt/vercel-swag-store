"use client";

import { useState } from "react";
import { useCart } from "@/components/cart/CartProvider";
import { QuantitySelector } from "@/components/products/QuantitySelector";
import { AddToCartButton } from "@/components/products/AddToCartButton";
import type { Product } from "@/lib/products";

type ProductActionsProps = {
  product: Product;
  stock: number;
};

export function ProductActions({ product, stock }: ProductActionsProps) {
  const [quantity, setQuantity] = useState(1);
  const { cart, addToCart, isPending, error } = useCart();

  const inCart =
    cart?.items.find((i) => i.productId === product.id)?.quantity ?? 0;
  const remaining = stock - inCart;

  async function handleAddToCart() {
    await addToCart(product.id, quantity);
    setQuantity(1);
  }

  if (remaining <= 0) {
    return <AddToCartButton disabled />;
  }

  return (
    <>
      <QuantitySelector
        max={remaining}
        value={Math.min(quantity, remaining)}
        onChange={setQuantity}
      />
      <AddToCartButton onClick={handleAddToCart} disabled={isPending} />
      {error && <p className="text-xs text-red-500">{error}</p>}
    </>
  );
}
