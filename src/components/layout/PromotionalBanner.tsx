import { getPromotion } from "@/lib/promotions";

export async function PromotionalBanner() {
  const promo = await getPromotion();

  if (!promo) return null;

  return (
    <div className="flex items-center justify-center gap-2 bg-black px-4 py-2 text-sm font-medium text-white">
      <span>{promo.title}</span>
      {promo.description && (
        <span className="hidden text-gray-400 sm:inline">
          &mdash; {promo.description}
        </span>
      )}
      {promo.discountPercent > 0 && (
        <span className="rounded bg-white px-1.5 py-0.5 text-xs font-semibold text-black">
          {promo.discountPercent}% OFF
        </span>
      )}
      {promo.code !== "AUTO" && (
        <span className="rounded border border-gray-600 px-1.5 py-0.5 text-xs font-mono">
          {promo.code}
        </span>
      )}
    </div>
  );
}
