"use client";

type AddToCartButtonProps = {
  disabled?: boolean;
  loading?: boolean;
  onClick?: () => void;
};

export function AddToCartButton({
  disabled,
  loading,
  onClick,
}: AddToCartButtonProps) {
  if (loading) {
    return (
      <div className="h-12 w-full max-w-xs rounded-full bg-gray-200 dark:bg-gray-700 animate-pulse" />
    );
  }

  return (
    <button
      disabled={disabled}
      onClick={onClick}
      className="h-12 w-full max-w-xs rounded-full bg-black px-8 text-sm font-semibold text-white transition-colors hover:bg-gray-800 disabled:opacity-40 disabled:cursor-not-allowed dark:bg-white dark:text-black dark:hover:bg-gray-200 cursor-pointer"
    >
      Add to Cart
    </button>
  );
}
