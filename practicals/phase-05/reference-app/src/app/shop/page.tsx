import QuantitySelector from "@/components/QuantitySelector";

type Product = { id: number; name: string; price: number; description: string };
const product: Product = { id: 1, name: "Laptop", price: 150000, description: "High-performance laptop" };

export default function ShopPage() {
  return (
    <main className="max-w-lg mx-auto space-y-3">
      <h1 className="text-2xl font-bold">Product Details</h1>
      <h2>{product.name}</h2>
      <p>Price: LKR {product.price.toLocaleString("en-LK")}</p>
      <p>{product.description}</p>
      <QuantitySelector price={product.price} />
    </main>
  );
}
