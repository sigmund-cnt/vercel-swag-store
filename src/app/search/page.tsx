import type { Metadata } from "next";
import { getProducts, getCategories } from "@/lib/products";
import { ProductCard } from "@/components/products/ProductCard";
import { SearchForm } from "@/components/search/SearchForm";
import { CategoryFilter } from "@/components/search/CategoryFilter";

export const metadata: Metadata = {
  title: "Search",
  openGraph: {
    title: "Search",
    type: "website",
  },
};

export async function SearchPage(props: PageProps<"/search">) {
  const { q: query, category } = await props.searchParams;

  const q = (query as string | undefined)?.trim() ?? "";
  const categorySlug = category as string | undefined;

  const [results, categories] = await Promise.all([
    getProducts({
      ...(q && { search: q, limit: 5 }),
      ...(categorySlug && { category: categorySlug }),
    }),
    getCategories(),
  ]);

  const selectedCategory = categories.find((c) => c.slug === categorySlug);

  return (
    <main className="mx-auto w-full max-w-7xl px-6 py-12">
      <h1 className="text-3xl font-bold tracking-tight mb-8">Search</h1>
      <div className="flex flex-wrap gap-3">
        <SearchForm query={query as string | undefined} />
        <CategoryFilter
          categories={categories}
          query={query as string | undefined}
          category={categorySlug}
        />
      </div>
      {q ? (
        <p className="mt-6 text-sm text-gray-500 dark:text-gray-400">
          {results.length} result {results.length !== 1 ? "s" : ""} for &ldquo;
          {query}&rdquo;{results.length === 5 ? " (showing top 5)" : ""}
        </p>
      ) : (
        <p className="mt-6 text-sm font-medium text-gray-700 dark:text-gray-300">
          Popular products
        </p>
      )}
      {results.length > 0 ? (
        <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {results.map((product, index) => (
            <ProductCard key={product.id} product={product} eager={index < 4} />
          ))}
        </div>
      ) : (
        <div className="mt-16 flex flex-col items-center gap-3 text-center">
          <p className="text-base font-medium text-gray-900 dark:text-gray-100">
            No products found
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {q && selectedCategory ? (
              <>
                No &ldquo;{query}&rdquo; results in {selectedCategory.name}. Try
                a different category or search term.
              </>
            ) : q ? (
              <>
                No results for &ldquo;{query}&rdquo;. Try a different search
                term.
              </>
            ) : (
              <>No products in {selectedCategory?.name}.</>
            )}
          </p>
        </div>
      )}
    </main>
  );
}

export default SearchPage;
