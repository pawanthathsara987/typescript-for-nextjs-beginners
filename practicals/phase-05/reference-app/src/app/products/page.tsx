import Link from "next/link";
import { products } from "@/lib/products";

export default function ProductsPage() {
  return (
    <main>
      <h1 className="text-2xl font-bold">Products</h1>
      <div className="grid gap-4 mt-4">
        {products.map(product => (
          <article key={product.id} className="border rounded-lg p-4">
            <h2>{product.name}</h2>
            <p>Price: LKR {product.price.toLocaleString("en-LK")}</p>
            <Link href={`/products/${product.id}`} className="text-blue-600">View Details</Link>
          </article>
        ))}
      </div>
    </main>
  );
}
