import { useState } from "react";

export default function useQuantity() {
  const [quantity, setQuantity] = useState(1);

  const increaseQuantity = () => setQuantity(value => value + 1);
  const decreaseQuantity = () => setQuantity(value => Math.max(1, value - 1));
  const resetQuantity = () => setQuantity(1);

  return { quantity, increaseQuantity, decreaseQuantity, resetQuantity };
}
