import { api, throwApiError, type ApiResponse } from "./api";
import type { Product } from "./products";

export type CartItem = {
  productId: string;
  quantity: number;
  addedAt: string;
  product: Product;
  lineTotal: number;
};

export type Cart = {
  token: string;
  items: CartItem[];
  totalItems: number;
  subtotal: number;
  currency: string;
  createdAt: string;
  updatedAt: string;
};

function cartApi(
  token: string,
  path: string,
  init?: RequestInit,
): Promise<Response> {
  return api(path, {
    ...init,
    headers: {
      "x-cart-token": token,
      ...init?.headers,
    },
  });
}

export async function createCart(): Promise<Cart> {
  const res = await api("/cart/create", { method: "POST" });
  if (!res.ok) await throwApiError(res);

  const token = res.headers.get("x-cart-token");
  if (!token) throw new Error("No cart token in response");

  const json: ApiResponse<Omit<Cart, "token">> = await res.json();
  return { ...json.data, token };
}

export async function getCart(token: string): Promise<Cart> {
  const res = await cartApi(token, "/cart");
  if (!res.ok) await throwApiError(res);

  const json: ApiResponse<Cart> = await res.json();
  return json.data;
}

export async function addCartItem(
  token: string,
  productId: string,
  quantity: number,
): Promise<Cart> {
  const res = await cartApi(token, "/cart", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ productId, quantity }),
  });
  if (!res.ok) await throwApiError(res);

  const json: ApiResponse<Cart> = await res.json();
  return json.data;
}

export async function updateCartItem(
  token: string,
  productId: string,
  quantity: number,
): Promise<Cart> {
  const res = await cartApi(token, `/cart/${productId}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ quantity }),
  });
  if (!res.ok) await throwApiError(res);

  const json: ApiResponse<Cart> = await res.json();
  return json.data;
}

export async function removeCartItem(
  token: string,
  productId: string,
): Promise<Cart> {
  const res = await cartApi(token, `/cart/${productId}`, {
    method: "DELETE",
  });
  if (!res.ok) await throwApiError(res);
  const json: ApiResponse<Cart> = await res.json();
  return json.data;
}
