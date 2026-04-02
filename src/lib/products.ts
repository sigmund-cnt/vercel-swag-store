import { api, throwApiError, type ApiResponse } from "./api";

export type Category = {
  slug: string;
  name: string;
  productCount: number;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  category: string;
  images: string[];
  tags: string[];
  featured: boolean;
  createdAt: string;
};

export type Stock = {
  productId: string;
  stock: number;
  inStock: boolean;
  lowStock: boolean;
};

export async function getCategories(): Promise<Category[]> {
  "use cache";

  const res = await api("/categories");
  if (!res.ok) await throwApiError(res);

  const json: ApiResponse<Category[]> = await res.json();
  return json.data;
}

export type ProductsParams = {
  search?: string;
  category?: string;
  page?: number;
  limit?: number;
  featured?: boolean;
};

export async function getProducts(params?: ProductsParams): Promise<Product[]> {
  "use cache";

  const qs = new URLSearchParams();

  if (params?.search) qs.set("search", params.search);
  if (params?.category) qs.set("category", params.category);
  if (params?.page != null) qs.set("page", String(params.page));
  if (params?.limit != null) qs.set("limit", String(params.limit));
  if (params?.featured != null) qs.set("featured", String(params.featured));

  const query = qs.toString();

  const res = await api(query ? `/products?${query}` : "/products");
  if (!res.ok) await throwApiError(res);

  const json: ApiResponse<Product[]> = await res.json();
  return json.data;
}

export async function getFeaturedProducts(): Promise<Product[]> {
  return getProducts({ featured: true });
}

export async function getProduct(id: string): Promise<Product | null> {
  "use cache";

  const res = await api(`/products/${id}`);
  if (res.status === 404) return null;
  if (!res.ok) await throwApiError(res);

  const json: ApiResponse<Product> = await res.json();
  return json.data;
}

export async function getProductStock(id: string): Promise<Stock | null> {
  const res = await api(`/products/${id}/stock`);
  if (res.status === 404) return null;
  if (!res.ok) await throwApiError(res);

  const json: ApiResponse<Stock> = await res.json();
  return json.data;
}
