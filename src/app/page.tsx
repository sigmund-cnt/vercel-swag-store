import { Suspense } from "react";
import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";

export const metadata: Metadata = {
  openGraph: {
    type: "website",
  },
};

function FeaturedProductsSkeleton() {
  return (
    <section className="px-6 py-12">
      <div className="mx-auto w-full max-w-7xl animate-pulse">
        <div className="mb-8 h-7 w-48 rounded bg-gray-200 dark:bg-gray-800" />
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="flex flex-col gap-3">
              <div className="aspect-square rounded-lg bg-gray-200 dark:bg-gray-800" />
              <div className="h-4 w-3/4 rounded bg-gray-200 dark:bg-gray-800" />
              <div className="h-4 w-1/4 rounded bg-gray-200 dark:bg-gray-800" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HomePage() {
  return (
    <main className="flex flex-1 flex-col">
      <Hero />
      <Suspense fallback={<FeaturedProductsSkeleton />}>
        <FeaturedProducts />
      </Suspense>
    </main>
  );
}

export default HomePage;
