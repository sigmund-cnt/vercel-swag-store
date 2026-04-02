type StockIndicatorProps = {
  stock: number;
};

export function StockIndicator({ stock }: StockIndicatorProps) {
  if (stock === 0) {
    return (
      <span className="text-sm font-medium text-red-500">Out of stock</span>
    );
  }
  if (stock <= 5) {
    return (
      <span className="text-sm font-medium text-amber-500">
        Only {stock} left in stock
      </span>
    );
  }
  return (
    <span className="text-sm font-medium text-green-600 dark:text-green-500">
      In stock
    </span>
  );
}
