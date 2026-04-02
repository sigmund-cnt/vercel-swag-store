import { api, throwApiError, type ApiResponse } from "./api";

export type Promotion = {
  id: string;
  title: string;
  description: string;
  discountPercent: number;
  code: string;
  validFrom: string;
  validUntil: string;
  active: boolean;
};

export async function getPromotion(): Promise<Promotion | null> {
  "use cache";

  const res = await api("/promotions");
  if (!res.ok) await throwApiError(res);

  const json: ApiResponse<Promotion> = await res.json();
  if (!json.data.active) return null;
  return json.data;
}
