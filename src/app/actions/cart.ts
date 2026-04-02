"use server";

import {
  createCart,
  getCart,
  addCartItem,
  updateCartItem,
  removeCartItem,
  type Cart,
} from "@/lib/cart";

export async function getCartAction(
  token: string | null,
): Promise<{ cart: Cart; token: string }> {
  if (token) {
    try {
      const cart = await getCart(token);
      return { cart, token };
    } catch {
      // ignore
    }
  }
  const cart = await createCart();
  return { cart, token: cart.token };
}

export async function addToCartAction(
  token: string,
  productId: string,
  quantity: number,
): Promise<Cart> {
  return addCartItem(token, productId, quantity);
}

export async function updateCartItemAction(
  token: string,
  productId: string,
  quantity: number,
): Promise<Cart> {
  return updateCartItem(token, productId, quantity);
}

export async function removeCartItemAction(
  token: string,
  productId: string,
): Promise<Cart> {
  return removeCartItem(token, productId);
}
