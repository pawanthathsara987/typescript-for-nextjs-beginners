import { getProducts } from "@/lib/api";

export default async function ProductsPage() {
  const products = await getProducts();
  return (
    <main>
      <h1 className="text-2xl font-bold mb-4">API Products</h1>
      {products.length === 0 && <p>No products available.</p>}
      <div className="grid gap-4">
        {products.map(product => (
          <article key={product.id} className="border rounded-lg p-4">
            <h2 className="font-bold">{product.title}</h2>
            <p>Price: ${product.price}</p>
            <p>{product.description}</p>
          </article>
        ))}
      </div>
    </main>
  );
}
