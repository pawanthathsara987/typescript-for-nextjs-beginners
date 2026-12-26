import { useState } from "react";

type Product = {
  id: number;
  name: string;
  price: number;
  category: string;
  inStock: boolean;
};

const initialProducts: Product[] = [
  { id: 1, name: "Laptop", price: 150000, category: "Electronics", inStock: true },
  { id: 2, name: "Keyboard", price: 8500, category: "Accessories", inStock: true },
  { id: 3, name: "Mouse", price: 3500, category: "Accessories", inStock: false },
  { id: 4, name: "Monitor", price: 75000, category: "Electronics", inStock: true },
  { id: 5, name: "Headphones", price: 12000, category: "Accessories", inStock: false }
];

export default function ProductDashboard() {
  const [search, setSearch] = useState("");
  const [availableOnly, setAvailableOnly] = useState(false);
  const products = initialProducts.filter(product =>
    product.name.toLowerCase().includes(search.toLowerCase()) &&
    (!availableOnly || product.inStock)
  );
  const foundProduct = initialProducts.find(product => product.id === 3);

  return (
    <main>
      <h1>Product Dashboard</h1>
      <input value={search} onChange={(event: React.ChangeEvent<HTMLInputElement>) => setSearch(event.target.value)} placeholder="Search products" />
      <label>
        <input type="checkbox" checked={availableOnly} onChange={(event: React.ChangeEvent<HTMLInputElement>) => setAvailableOnly(event.target.checked)} />
        Available only
      </label>
      <p>Available products: {initialProducts.filter(product => product.inStock).length}</p>
      {products.length === 0 ? <p>No products found.</p> : products.map(product => (
        <article key={product.id}>
          <h2>{product.name}</h2>
          <p>LKR {product.price.toLocaleString("en-LK")} – {product.category}</p>
          <p>{product.inStock ? "Available" : "Out of Stock"}</p>
        </article>
      ))}
      <p>Product with ID 3: {foundProduct?.name ?? "Not found"}</p>
    </main>
  );
}
