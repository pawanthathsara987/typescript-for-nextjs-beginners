"use client";

import { useState } from "react";
type Props = { price: number };

export default function QuantitySelector({ price }: Props) {
  const [quantity, setQuantity] = useState(1);
  const total = price * quantity;

  return (
    <section className="border rounded-lg p-4 mt-4 space-y-3">
      <h2 className="font-bold">Quantity Selector</h2>
      <div className="flex items-center gap-4">
        <button aria-label="Decrease quantity" className="bg-slate-600 text-white px-4 py-2 rounded disabled:opacity-50"
          onClick={() => setQuantity(previous => Math.max(1, previous - 1))} disabled={quantity === 1}>-</button>
        <span>Quantity: {quantity}</span>
        <button aria-label="Increase quantity" className="bg-blue-600 text-white px-4 py-2 rounded"
          onClick={() => setQuantity(previous => previous + 1)}>+</button>
      </div>
      <p>Total: LKR {total.toLocaleString("en-LK")}</p>
    </section>
  );
}
