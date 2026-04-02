"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

type SearchFormProps = {
  query?: string;
};

export function SearchForm({ query }: SearchFormProps) {
  const router = useRouter();
  const [value, setValue] = useState(query ?? "");
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setValue(query ?? "");
  }, [query]);

  function navigate(q: string) {
    const params = new URLSearchParams();

    if (q) params.set("q", q);

    router.push(`/search?${params.toString()}`);
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const val = e.target.value;
    setValue(val);

    if (debounceRef.current) clearTimeout(debounceRef.current);

    if (val.length >= 3 || val.length === 0) {
      debounceRef.current = setTimeout(() => navigate(val), 300);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (debounceRef.current) clearTimeout(debounceRef.current);

    navigate(value);
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-3 max-w-xl">
      <input
        type="search"
        name="q"
        value={value}
        onChange={handleChange}
        placeholder="Search products…"
        autoFocus
        className="flex-1 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm shadow-sm placeholder:text-gray-400 focus:border-gray-900 focus:outline-none focus:ring-1 focus:ring-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100 dark:placeholder:text-gray-500 dark:focus:border-gray-100 dark:focus:ring-gray-100"
      />
      <button
        type="submit"
        className="rounded-lg bg-gray-900 px-5 py-2 text-sm font-medium text-white hover:bg-gray-700 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200 transition-colors"
      >
        Search
      </button>
    </form>
  );
}
