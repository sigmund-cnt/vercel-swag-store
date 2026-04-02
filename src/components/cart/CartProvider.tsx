"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useTransition,
  ReactNode,
  TransitionStartFunction,
} from "react";
import { type Cart } from "@/lib/cart";
import {
  getCartAction,
  addToCartAction,
  updateCartItemAction,
  removeCartItemAction,
} from "@/app/actions/cart";

const CART_TOKEN_KEY = "cart-token";

type CartContextType = {
  cart: Cart | null;
  addToCart: (productId: string, quantity: number) => Promise<void>;
  updateItem: (productId: string, quantity: number) => Promise<void>;
  removeItem: (productId: string) => Promise<void>;
  isPending: boolean;
  startTransition: TransitionStartFunction;
  totalItems: number;
  error: string | null;
};

const CartContext = createContext<CartContextType | null>(null);

type CartProviderProps = {
  children: ReactNode;
};

export function CartProvider({ children }: CartProviderProps) {
  const [cart, setCart] = useState<Cart | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    const stored = sessionStorage.getItem(CART_TOKEN_KEY);
    startTransition(async () => {
      const { cart, token: newToken } = await getCartAction(stored);
      if (newToken !== stored) {
        sessionStorage.setItem(CART_TOKEN_KEY, newToken);
      }
      setToken(newToken);
      setCart(cart);
    });
  }, []);

  async function addToCart(productId: string, quantity: number) {
    if (!token) return;

    setError(null);

    startTransition(async () => {
      try {
        setCart(await addToCartAction(token, productId, quantity));
      } catch (e) {
        setError(e instanceof Error ? e.message : "Failed to add item to cart");
      }
    });
  }

  async function updateItem(productId: string, quantity: number) {
    if (!token) return;

    setError(null);

    startTransition(async () => {
      try {
        setCart(await updateCartItemAction(token, productId, quantity));
      } catch (e) {
        setError(e instanceof Error ? e.message : "Failed to update item");
      }
    });
  }

  async function removeItem(productId: string) {
    if (!token) return;

    setError(null);

    startTransition(async () => {
      try {
        setCart(await removeCartItemAction(token, productId));
      } catch (e) {
        setError(e instanceof Error ? e.message : "Failed to remove item");
      }
    });
  }

  const totalItems = cart?.totalItems ?? 0;

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        updateItem,
        removeItem,
        isPending,
        startTransition,
        totalItems,
        error,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextType {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
