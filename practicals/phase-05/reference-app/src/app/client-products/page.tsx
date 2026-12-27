"use client";

import { useEffect, useState } from "react";
import { isProductResponse } from "@/lib/api-types";
import type { ApiProduct } from "@/lib/api-types";

export default function ClientProductsPage() {
  const [products, setProducts] = useState<ApiProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    const baseUrl = process.env.NEXT_PUBLIC_DUMMYJSON_BASE_URL ?? "https://dummyjson.com";

    async function fetchProducts() {
      try {
        const response = await fetch(`${baseUrl}/products`, { signal: controller.signal });
        if (!response.ok) throw new Error("Failed to fetch products");
        const data: unknown = await response.json();
        if (!isProductResponse(data)) throw new Error("Invalid products response");
        if (!controller.signal.aborted) setProducts(data.products);
      } catch {
        if (!controller.signal.aborted) setError("Unable to load products.");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    void fetchProducts();
    return () => controller.abort();
  }, []);

  if (loading) return <p>Loading Products...</p>;
  if (error) return <p role="alert">{error}</p>;
  return (
    <main>
      <h1 className="text-2xl font-bold mb-4">Client Products</h1>
      {products.length === 0 && <p>No products available.</p>}
      {products.map(product => (
        <article key={product.id} className="border p-4 mb-2 rounded">
          <h2>{product.title}</h2>
          <p>Price: ${product.price}</p>
        </article>
      ))}
    </main>
  );
}
