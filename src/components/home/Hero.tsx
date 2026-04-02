import Link from "next/link";
import { HeroIllustration } from "@/components/icons/HeroIllustration";

export function Hero() {
  return (
    <section className="flex flex-1 items-center justify-center px-6 py-20">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-12 md:flex-row md:gap-16">
        <div className="flex flex-1 flex-col items-center gap-6 text-center md:items-start md:text-left">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-gray-50 sm:text-5xl">
            Welcome to Vercel Swag Store
          </h1>
          <p className="max-w-md text-lg leading-relaxed text-gray-600 dark:text-gray-400">
            Browse our collection of official Vercel merchandise.
          </p>
          <Link
            href="/search"
            className="inline-flex h-12 items-center justify-center rounded-full bg-black px-8 text-sm font-semibold text-white transition-colors hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200"
          >
            Shop Now
          </Link>
        </div>

        <div className="flex flex-1 items-center justify-center">
          <HeroIllustration className="w-full max-w-xs text-gray-900 dark:text-gray-50" />
        </div>
      </div>
    </section>
  );
}
