import { useEffect, useState } from "react";

type Product = { id: number; title: string; price: number; thumbnail: string };
type ApiResponse = { products: Product[] };

export default function ProductApiDashboard() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function fetchProducts() {
      try {
        const response = await fetch("https://dummyjson.com/products", {
          signal: controller.signal
        });
        if (!response.ok) throw new Error(`Request failed: ${response.status}`);
        const data: ApiResponse = await response.json();
        setProducts(data.products);
      } catch (caught) {
        if (caught instanceof Error && caught.name !== "AbortError") {
          setError(caught.message);
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    void fetchProducts();
    return () => controller.abort();
  }, []);

  const visibleProducts = products.filter(product =>
    product.title.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <p>Loading products...</p>;
  if (error) return <p role="alert">Error: {error}</p>;

  return (
    <main>
      <h1>Products from API</h1>
      <input value={search} onChange={(event: React.ChangeEvent<HTMLInputElement>) => setSearch(event.target.value)} placeholder="Search products" />
      {visibleProducts.length === 0 ? <p>No matching products.</p> : visibleProducts.map(product => (
        <article key={product.id}>
          <h2>{product.title}</h2>
          <p>Price: ${product.price}</p>
          <img src={product.thumbnail} alt={product.title} width="100" />
        </article>
      ))}
    </main>
  );
}
