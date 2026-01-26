import { getProducts } from "@/lib/strapi/queries";
import { ProductGrid } from "@/components/product/ProductGrid";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shop",
  description: "Explore our latest clothing collection",
};

export default async function ShopPage() {
  const { data: products } = await getProducts();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <header className="mb-8">
        <h1 className="text-3xl font-semibold">Shop</h1>
        <p className="mt-2 text-gray-600">
          Timeless essentials designed for everyday wear
        </p>
      </header>

      <ProductGrid products={products} />
    </div>
  );
}
