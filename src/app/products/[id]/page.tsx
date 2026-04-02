import { Suspense } from "react";
import type { Metadata } from "next";
import { getProduct, getProducts } from "@/lib/products";
import { ProductImage } from "@/components/products/ProductImage";
import { ProductInfo } from "@/components/products/ProductInfo";
import { ProductStock } from "@/components/products/ProductStock";
import { AddToCartButton } from "@/components/products/AddToCartButton";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  const products = await getProducts();

  return products.map((p) => ({ id: p.slug }));
}

export async function generateMetadata(
  props: PageProps<"/products/[id]">,
): Promise<Metadata> {
  const { id } = await props.params;
  const product = await getProduct(id);

  if (!product) return {};

  return {
    title: product.name,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
      type: "website",
      images: product.images[0] ? [{ url: product.images[0] }] : [],
    },
  };
}

export async function ProductPage(props: PageProps<"/products/[id]">) {
  const { id } = await props.params;
  const product = await getProduct(id);

  if (!product) notFound();

  return (
    <main>
      <div className="mx-auto grid w-full max-w-5xl grid-cols-1 gap-8 px-6 py-12 md:grid-cols-2">
        <ProductImage product={product} />
        <ProductInfo product={product}>
          <Suspense fallback={<AddToCartButton loading />}>
            <ProductStock id={id} product={product} />
          </Suspense>
        </ProductInfo>
      </div>
    </main>
  );
}

export default ProductPage;
