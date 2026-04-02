"use client";

import { useRouter } from "next/navigation";
import type { Category } from "@/lib/products";

type CategoryFilterProps = {
  categories: Category[];
  category?: string;
  query?: string;
};

export function CategoryFilter({
  categories,
  category,
  query,
}: CategoryFilterProps) {
  const router = useRouter();

  function handleChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const params = new URLSearchParams();

    if (query) params.set("q", query);

    if (e.target.value) params.set("category", e.target.value);

    router.push(`/search?${params.toString()}`);
  }

  return (
    <select
      value={category ?? ""}
      onChange={handleChange}
      aria-label="Filter by category"
      className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm shadow-sm focus:border-gray-900 focus:outline-none focus:ring-1 focus:ring-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100 dark:focus:border-gray-100 dark:focus:ring-gray-100"
    >
      <option value="">All categories</option>
      {categories.map((c) => (
        <option key={c.slug} value={c.slug}>
          {c.name}
        </option>
      ))}
    </select>
  );
}
