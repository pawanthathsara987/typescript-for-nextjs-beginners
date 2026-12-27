"use client";

import { useState } from "react";
type Props = { pricePerNight: number };

export default function BookingCalculator({ pricePerNight }: Props) {
  const [nights, setNights] = useState(1);
  const total = pricePerNight * nights;

  return (
    <section className="border rounded-lg p-4 mt-4 space-y-3">
      <h2 className="font-bold">Booking Calculator</h2>
      <div className="flex items-center gap-4">
        <button aria-label="Decrease nights" className="bg-slate-600 text-white px-4 py-2 rounded disabled:opacity-50"
          onClick={() => setNights(previous => Math.max(1, previous - 1))} disabled={nights === 1}>-</button>
        <span>Nights: {nights}</span>
        <button aria-label="Increase nights" className="bg-blue-600 text-white px-4 py-2 rounded"
          onClick={() => setNights(previous => previous + 1)}>+</button>
      </div>
      <p>Total: LKR {total.toLocaleString("en-LK")}</p>
    </section>
  );
}
