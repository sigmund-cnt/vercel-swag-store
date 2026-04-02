import Link from "next/link";
import { CartButton } from "@/components/cart/CartButton";
import { LogoIcon } from "@/components/icons/LogoIcon";

export function Header() {
  return (
    <header className="border-b border-gray-200 px-6 py-4 dark:border-gray-800">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2">
            <LogoIcon />
            <span className="font-semibold text-lg tracking-tight">
              Swag Store
            </span>
          </Link>

          <nav className="flex items-center gap-6">
            <Link
              href="/"
              className="text-sm text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100 transition-colors"
            >
              Home
            </Link>
            <Link
              href="/search"
              className="text-sm text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100 transition-colors"
            >
              Search
            </Link>
          </nav>
        </div>

        <CartButton />
      </div>
    </header>
  );
}
