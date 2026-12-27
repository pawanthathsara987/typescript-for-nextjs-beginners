"use client";
import { useState } from "react";
type Props = { pricePerNight: number };

export default function BookingCalculator({ pricePerNight }: Props) {
  const [nights, setNights] = useState(1);
  // TODO: Add increase/decrease handlers, minimum 1, and total price.
  return <div><p>Price: {pricePerNight}</p><p>Nights: {nights}</p><button onClick={() => setNights(1)}>Reset</button></div>;
}
