import ProductCard from "./components/ProductCard";

export default function App() {
  return (
    <main>
      <h1>Product Management</h1>
      <ProductCard id={1} name="Laptop" price={150000} category="Electronics" inStock />
      <ProductCard id={2} name="Keyboard" price={8500} category="Accessories" inStock />
      <ProductCard id={3} name="Mouse" price={3500} category="Accessories" inStock={false} />
    </main>
  );
}
