"use client";

type QuantitySelectorProps = {
  max: number;
  value: number;
  onChange: (value: number) => void;
};

export function QuantitySelector({
  max,
  value,
  onChange,
}: QuantitySelectorProps) {
  return (
    <div className="flex items-center gap-3">
      <button
        onClick={() => onChange(Math.max(1, value - 1))}
        disabled={value <= 1}
        className="flex h-9 w-9 items-center justify-center rounded-md border border-gray-300 dark:border-gray-700 disabled:opacity-40 cursor-pointer disabled:cursor-default"
      >
        −
      </button>
      <span className="w-6 text-center tabular-nums">{value}</span>
      <button
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        className="flex h-9 w-9 items-center justify-center rounded-md border border-gray-300 dark:border-gray-700 disabled:opacity-40 cursor-pointer disabled:cursor-default"
      >
        +
      </button>
    </div>
  );
}
