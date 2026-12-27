import { products } from "@/lib/products";

type ProductPageProps = { params: Promise<{ id: string }> };

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = products.find(item => item.id === Number(id));

  if (!product) return <h1>Product Not Found!</h1>;
  return (
    <main className="space-y-2">
      <h1 className="text-2xl font-bold">Product Details</h1>
      <h2>{product.name}</h2>
      <p>Product ID: {product.id}</p>
      <p>Price: LKR {product.price.toLocaleString("en-LK")}</p>
      <p>Category: {product.category}</p>
    </main>
  );
}
