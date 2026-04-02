import { getFeaturedProducts } from "@/lib/products";
import { ProductCard } from "@/components/products/ProductCard";

export async function FeaturedProducts() {
  const products = await getFeaturedProducts();

  return (
    <section className="px-6 py-12">
      <div className="mx-auto w-full max-w-7xl">
        <h2 className="text-2xl font-semibold mb-8">Featured Products</h2>
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} eager={index < 4} />
          ))}
        </div>
      </div>
    </section>
  );
}
