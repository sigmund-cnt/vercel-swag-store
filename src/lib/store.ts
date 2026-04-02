import { api, throwApiError, type ApiResponse } from "./api";

export type StoreConfig = {
  storeName: string;
  currency: string;
  seo: {
    defaultTitle: string;
    titleTemplate: string;
    defaultDescription: string;
  };
};

export function formatPrice(cents: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(cents / 100);
}

export async function getStoreConfig(): Promise<StoreConfig> {
  "use cache";

  const res = await api("/store/config");
  if (!res.ok) await throwApiError(res);

  const json: ApiResponse<StoreConfig> = await res.json();
  return json.data;
}
