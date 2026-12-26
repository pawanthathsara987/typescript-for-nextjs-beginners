import { useState } from "react";

type CartProduct = {
  id: number;
  name: string;
  price: number;
  quantity: number;
};

export default function ShoppingCart() {
  const [products, setProducts] = useState<CartProduct[]>([
    { id: 1, name: "Laptop", price: 150000, quantity: 1 },
    { id: 2, name: "Keyboard", price: 8500, quantity: 2 },
    { id: 3, name: "Mouse", price: 3500, quantity: 1 }
  ]);

  const increaseQuantity = (id: number) => {
    setProducts(previous =>
      previous.map(product =>
        product.id === id
          ? { ...product, quantity: product.quantity + 1 }
          : product
      )
    );
  };

  const decreaseQuantity = (id: number) => {
    setProducts(previous =>
      previous.map(product =>
        product.id === id && product.quantity > 1
          ? { ...product, quantity: product.quantity - 1 }
          : product
      )
    );
  };

  const total = products.reduce(
    (sum, product) => sum + product.price * product.quantity,
    0
  );

  return (
    <main>
      <h1>My Shopping Cart</h1>
      {products.map(product => (
        <article key={product.id}>
          <h2>{product.name}</h2>
          <p>Price: LKR {product.price.toLocaleString("en-LK")}</p>
          <button onClick={() => decreaseQuantity(product.id)}>-</button>
          <span> Quantity: {product.quantity} </span>
          <button onClick={() => increaseQuantity(product.id)}>+</button>
          <p>Subtotal: LKR {(product.price * product.quantity).toLocaleString("en-LK")}</p>
        </article>
      ))}
      <h2>Total: LKR {total.toLocaleString("en-LK")}</h2>
    </main>
  );
}
