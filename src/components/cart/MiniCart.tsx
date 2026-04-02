"use client";

import Image from "next/image";
import { useOptimistic } from "react";
import { useCart } from "@/components/cart/CartProvider";
import type { CartItem } from "@/lib/cart";

type OptimisticAction =
  | { type: "remove"; productId: string }
  | { type: "update"; productId: string; quantity: number };

function applyOptimistic(
  items: CartItem[],
  action: OptimisticAction,
): CartItem[] {
  if (action.type === "remove") {
    return items.filter((i) => i.productId !== action.productId);
  }
  return items.map((i) =>
    i.productId === action.productId
      ? {
          ...i,
          quantity: action.quantity,
          lineTotal: i.product.price * action.quantity,
        }
      : i,
  );
}

export function MiniCart() {
  const { cart, updateItem, removeItem, isPending, startTransition, error } =
    useCart();
  const items = cart?.items ?? [];

  const [optimisticItems, updateOptimistic] = useOptimistic(
    items,
    applyOptimistic,
  );

  const optimisticSubtotal = optimisticItems.reduce(
    (sum, i) => sum + i.lineTotal,
    0,
  );

  function handleUpdate(productId: string, quantity: number) {
    startTransition(async () => {
      updateOptimistic({ type: "update", productId, quantity });
      await updateItem(productId, quantity);
    });
  }

  function handleRemove(productId: string) {
    startTransition(async () => {
      updateOptimistic({ type: "remove", productId });
      await removeItem(productId);
    });
  }

  if (optimisticItems.length === 0) {
    return (
      <p className="px-4 py-8 text-center text-sm text-gray-500">
        Your cart is empty.
      </p>
    );
  }

  return (
    <>
      <ul className="max-h-80 divide-y divide-gray-100 overflow-y-auto dark:divide-gray-800">
        {optimisticItems.map((item) => (
          <li key={item.productId} className="flex gap-3 px-4 py-3">
            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-md bg-gray-100 dark:bg-gray-800">
              <Image
                src={item.product.images[0]}
                alt={item.product.name}
                fill
                sizes="56px"
                className="object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col gap-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <span className="truncate text-sm font-medium leading-tight">
                  {item.product.name}
                </span>
                <span className="shrink-0 text-sm">
                  ${(item.lineTotal / 100).toFixed(2)}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex items-center rounded-md border border-gray-200 dark:border-gray-700">
                  <button
                    onClick={() =>
                      handleUpdate(item.productId, item.quantity - 1)
                    }
                    disabled={isPending || item.quantity <= 1}
                    className="flex h-6 w-6 items-center justify-center text-gray-500 hover:text-gray-900 disabled:opacity-40 dark:hover:text-gray-100"
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <span className="w-6 text-center text-xs">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() =>
                      handleUpdate(item.productId, item.quantity + 1)
                    }
                    disabled={isPending}
                    className="flex h-6 w-6 items-center justify-center text-gray-500 hover:text-gray-900 disabled:opacity-40 dark:hover:text-gray-100"
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
                <button
                  onClick={() => handleRemove(item.productId)}
                  disabled={isPending}
                  className="text-xs text-gray-400 hover:text-red-500 disabled:opacity-40"
                  aria-label="Remove item"
                >
                  Remove
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>

      {error && <p className="px-4 py-2 text-xs text-red-500">{error}</p>}
      <div className="border-t border-gray-100 dark:border-gray-800 px-4 py-3 flex flex-col gap-3">
        <div className="flex justify-between text-sm font-semibold">
          <span>Subtotal</span>
          <span>${(optimisticSubtotal / 100).toFixed(2)}</span>
        </div>
        <button className="h-10 w-full rounded-full bg-black text-sm font-semibold text-white transition-colors hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200 cursor-pointer">
          Checkout
        </button>
      </div>
    </>
  );
}
