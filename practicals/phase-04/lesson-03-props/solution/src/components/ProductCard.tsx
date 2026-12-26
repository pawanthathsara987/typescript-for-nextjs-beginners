type ProductCardProps = {
  id: number;
  name: string;
  price: number;
  category: string;
  inStock: boolean;
};

export default function ProductCard({
  id, name, price, category, inStock
}: ProductCardProps) {
  return (
    <article>
      <h2>{name}</h2>
      <p>ID: {id}</p>
      <p>Price: LKR {price.toLocaleString("en-LK")}</p>
      <p>Category: {category}</p>
      <p>{inStock ? "In Stock" : "Out of Stock"}</p>
    </article>
  );
}
