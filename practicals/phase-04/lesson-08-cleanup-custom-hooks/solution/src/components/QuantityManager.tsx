import useQuantity from "../hooks/useQuantity";

export default function QuantityManager() {
  const { quantity, increaseQuantity, decreaseQuantity, resetQuantity } = useQuantity();

  return (
    <main>
      <h1>Quantity Manager</h1>
      <button onClick={decreaseQuantity}>-</button>
      <span> Quantity: {quantity} </span>
      <button onClick={increaseQuantity}>+</button>
      <button onClick={resetQuantity}>Reset</button>
    </main>
  );
}
