"use client";

import { useState, useRef, useEffect } from "react";
import { useCart } from "@/components/cart/CartProvider";
import { CartIcon } from "@/components/icons/CartIcon";
import { MiniCart } from "@/components/cart/MiniCart";

export function CartButton() {
  const [open, setOpen] = useState(false);
  const { totalItems } = useCart();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }

    if (open) document.addEventListener("mousedown", onClickOutside);

    return () => document.removeEventListener("mousedown", onClickOutside);
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label={`Cart${totalItems > 0 ? ` (${totalItems} items)` : ""}`}
        className="relative text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100 transition-colors cursor-pointer"
      >
        <CartIcon />
        {totalItems > 0 && (
          <span className="absolute -top-2 -right-2 flex h-4 w-4 items-center justify-center rounded-full bg-black text-[10px] font-semibold text-white dark:bg-white dark:text-black">
            {totalItems > 99 ? "99+" : totalItems}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-3 w-80 rounded-xl border border-gray-200 bg-white shadow-lg dark:border-gray-800 dark:bg-gray-950 z-50">
          <MiniCart />
        </div>
      )}
    </div>
  );
}
